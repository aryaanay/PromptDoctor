using System;
using System.Drawing;
using System.Drawing.Drawing2D;
using System.Windows.Forms;
using System.Windows.Automation;
using System.Runtime.InteropServices;
using System.Diagnostics;
using System.IO;
using System.Linq;
using System.Text.RegularExpressions;
using AE=System.Windows.Automation.AutomationElement;
using Timer=System.Windows.Forms.Timer;

class Inline : Form {
 [DllImport("user32.dll")] static extern IntPtr GetForegroundWindow();
 [DllImport("user32.dll")] static extern uint GetWindowThreadProcessId(IntPtr h,out int pid);
 [DllImport("user32.dll")] static extern bool SetProcessDPIAware();
 readonly Timer watch=new Timer{Interval=420}, frame=new Timer{Interval=40};
 readonly NotifyIcon tray=new NotifyIcon();
 AE editor; IntPtr owner; Form panel;
 DateTime restoreUntil; string before,after; AE last;
 static bool test=false;
 static string root=AppDomain.CurrentDomain.BaseDirectory;
 static string clean(string s){return s.Replace("\r\n","\n").TrimEnd('\r','\n');}
 static ValuePattern pattern(AE e){
  object p;
  if(e==null||e.Current.IsPassword||!e.Current.IsEnabled||e.Current.IsOffscreen||
   !e.TryGetCurrentPattern(ValuePattern.Pattern,out p)||((ValuePattern)p).Current.IsReadOnly)return null;
  return (ValuePattern)p;
 }
 static string fullDraft(AE e){
  var value=pattern(e).Current.Value;
  object document;
  if(e.TryGetCurrentPattern(TextPattern.Pattern,out document)){
   var entire=((TextPattern)document).DocumentRange.GetText(-1);
   if(entire!=null&&clean(entire)==clean(value))return value;
   if(entire!=null&&entire.Length>value.Length){
    if(clean(entire).StartsWith(clean(value),StringComparison.Ordinal))return entire;
    throw new Exception("Conflicting editor text. No edit attempted.");
   }
  }
  if(value.Length==2000)throw new Exception("This editor may be hiding part of the draft. Use the companion.");
  return value;
 }
 static bool allowed(IntPtr hwnd){
  int pid;GetWindowThreadProcessId(hwnd,out pid);
  string name=Process.GetProcessById(pid).ProcessName.ToLowerInvariant();
  return test?name=="pdfixture":name=="chatgpt"||name=="codex";
 }
 static bool valid(AE target,IntPtr hwnd,string original){
  if(!allowed(hwnd)||!IsDescendant(target,hwnd))return false;
  var p=pattern(target);
  return p!=null&&fullDraft(target)==original;
 }
 static bool IsDescendant(AE target,IntPtr hwnd){
  for(var e=target;e!=null;e=TreeWalker.ControlViewWalker.GetParent(e))
   if(e.Current.NativeWindowHandle==hwnd.ToInt32())return true;
  return false;
 }
 static void replace(AE target,IntPtr hwnd,string original,string value){
  if(!valid(target,hwnd,original))throw new Exception("Draft changed. Review it again.");
  pattern(target).SetValue(value); for(int step=0;step<12;step++){if(clean(fullDraft(target))==clean(value))break;System.Threading.Thread.Sleep(30);}
  if(clean(fullDraft(target))!=clean(value))throw new Exception("Check the editor. The app did not confirm this edit. Expected "+value.Length+" characters, read "+fullDraft(target).Length);
 }
 protected override void WndProc(ref Message m){if(m.Msg==0x21){m.Result=(IntPtr)3;return;}base.WndProc(ref m);}
 protected override bool ShowWithoutActivation{get{return true;}}
 protected override CreateParams CreateParams{get{var p=base.CreateParams;p.ExStyle|=0x08000000|0x80|0x80000;return p;}}
 void reset(){Hide();frame.Stop();editor=null;}
 void scan(){
  if(panel!=null)return;
  try{
   var h=GetForegroundWindow(); if(h==IntPtr.Zero){reset();return;} if(last!=null&&DateTime.UtcNow>restoreUntil){last=null;before=null;after=null;}
   if(!allowed(h)){reset();return;}
   var e=AE.FocusedElement;
   if(e==null||e.Current.ControlType!=ControlType.Edit||!IsDescendant(e,h)||pattern(e)==null||
     !(e.Current.ClassName.Contains("ProseMirror")||test)){reset();return;}
   var r=e.Current.BoundingRectangle;
   if(r.Width<160||r.Height<16){reset();return;}
   editor=e;owner=h;
   var area=Screen.FromHandle(h).WorkingArea;
   var anchor=new Point((int)r.Right-1,(int)r.Top);
   if(!area.Contains(anchor)||anchor.X-area.Left<Width||GetForegroundWindow()!=h){reset();return;}
   Location=new Point(anchor.X-Width,Math.Max(area.Top,anchor.Y-Height+1));
   if(!Visible){
    if(!paintOrb()){reset();return;}
    Show();if(SystemInformation.IsMenuAnimationEnabled)frame.Start();
   }
  }catch{reset();}
 }
 [DllImport("gdi32.dll")] static extern IntPtr CreateCompatibleDC(IntPtr dc);
 [DllImport("gdi32.dll")] static extern IntPtr SelectObject(IntPtr dc,IntPtr obj);
 [DllImport("gdi32.dll")] static extern bool DeleteObject(IntPtr obj);
 [DllImport("gdi32.dll")] static extern bool DeleteDC(IntPtr dc);
 [DllImport("user32.dll")] static extern bool UpdateLayeredWindow(IntPtr window,IntPtr screen,ref Point dest,ref Size size,IntPtr source,ref Point origin,uint key,ref uint blend,uint flags);
 bool paintOrb(){
  using(var bitmap=new Bitmap(42,42,System.Drawing.Imaging.PixelFormat.Format32bppPArgb)){
   using(var g=Graphics.FromImage(bitmap))drawOrb(g);
#if TEST
   if(test && (bitmap.GetPixel(0,0).A!=0||bitmap.GetPixel(21,21).A!=255))throw new Exception("Unexpected orb alpha");
#endif
   var dc=CreateCompatibleDC(IntPtr.Zero);
   if(dc==IntPtr.Zero)return false;
   IntPtr handle=IntPtr.Zero,old=IntPtr.Zero;
   try{
    handle=bitmap.GetHbitmap(Color.FromArgb(0));
    old=SelectObject(dc,handle);
    if(old==IntPtr.Zero)return false;
    var dest=Location;var origin=Point.Empty;var size=bitmap.Size;
    uint blend=0x01ff0000; // AC_SRC_ALPHA, full opacity
    return UpdateLayeredWindow(Handle,IntPtr.Zero,ref dest,ref size,dc,ref origin,0,ref blend,2);
   }finally{
    if(old!=IntPtr.Zero)SelectObject(dc,old);
    if(handle!=IntPtr.Zero)DeleteObject(handle);
    DeleteDC(dc);
   }
  }
 }
 void drawOrb(Graphics g){
  g.SmoothingMode=SmoothingMode.AntiAlias;
  double t=SystemInformation.IsMenuAnimationEnabled?DateTime.UtcNow.TimeOfDay.TotalSeconds*2*Math.PI/4.8:0;
  var pts=Enumerable.Range(0,32).Select(i=>{
   double u=i*Math.PI/16,r=17.5+0.85*Math.Sin(3*u+2*t)+0.65*Math.Cos(2*u-3*t);
   return new PointF((float)(21+r*Math.Cos(u)),(float)(21+r*Math.Sin(u)));
  }).ToArray();
  using(var path=new GraphicsPath()){
   path.AddClosedCurve(pts);
   using(var brush=new PathGradientBrush(path)){
    brush.CenterPoint=new PointF((float)(15+4*Math.Sin(t)),(float)(13+3*Math.Cos(2*t)));
    brush.InterpolationColors=new ColorBlend{Positions=new float[]{0,.35f,.76f,1},Colors=new[]{Color.FromArgb(113,58,234),Color.FromArgb(189,81,255),Color.HotPink,Color.White}};
    g.FillPath(brush,path);
   }
  }
 }
 const string ContextHint="Use the relevant details already established in this conversation. Follow my latest corrections and preserve all constraints. If a missing fact would change the result, ask me briefly instead of guessing.";
 static GraphicsPath rounded(RectangleF r,float radius){
  var p=new GraphicsPath();
  float d=radius*2;
  p.AddArc(r.Left,r.Top,d,d,180,90);
  p.AddArc(r.Right-d,r.Top,d,d,270,90);
  p.AddArc(r.Right-d,r.Bottom-d,d,d,0,90);
  p.AddArc(r.Left,r.Bottom-d,d,d,90,90);
  p.CloseFigure();return p;
 }
 class ActionButton:Button {
  public bool CloseIcon;
#if TEST
  public void verifyHover(){
   OnMouseEnter(EventArgs.Empty);progress=goal;
   using(var bmp=new Bitmap(Width,Height))
   using(var g=Graphics.FromImage(bmp)){
    g.Clear(Color.Magenta);
    g.DrawString("Draft",Font,Brushes.White,0,0);
    OnPaint(new PaintEventArgs(g,ClientRectangle));
    if(bmp.GetPixel(0,0).ToArgb()!=Parent.BackColor.ToArgb())throw new Exception("Stale pixels under hover");
   }
  }
#endif
  readonly Timer fade=new Timer{Interval=16};
  float progress,goal;
  public ActionButton(){
   SetStyle(ControlStyles.UserPaint|ControlStyles.AllPaintingInWmPaint|ControlStyles.OptimizedDoubleBuffer|ControlStyles.ResizeRedraw,true);
   UseVisualStyleBackColor=false;
   fade.Tick+=(s,e)=>{
    progress+=Math.Sign(goal-progress)*Math.Min(.18f,Math.Abs(goal-progress));
    if(Math.Abs(progress-goal)<.001f){progress=goal;fade.Stop();}
    Invalidate();
   };
  }
  protected override void Dispose(bool disposing){
   if(disposing)fade.Dispose();
   base.Dispose(disposing);
  }
  void animate(float value){
   goal=value;
   if(SystemInformation.IsMenuAnimationEnabled)fade.Start();
   else{progress=goal;Invalidate();}
  }
  protected override void OnMouseEnter(EventArgs e){base.OnMouseEnter(e);animate(1);}
  protected override void OnMouseLeave(EventArgs e){base.OnMouseLeave(e);animate(0);}
  protected override void OnPaint(PaintEventArgs e){
   var g=e.Graphics;
   // Own the entire buffer, including transparent corners and the hover wash.
   g.Clear(Parent==null?BackColor:Parent.BackColor);
   g.SmoothingMode=SmoothingMode.AntiAlias;
   float amount=Capture&&MouseButtons==MouseButtons.Left?1.45f:progress;
   float u=Height/(CloseIcon?28f:40f);
   using(var shape=rounded(new RectangleF(1,1,Width-2,Height-2),u*10)){
    Color fill=CloseIcon?Color.FromArgb((int)(28*amount),ForeColor):
      Enabled?Color.FromArgb(119-(int)(15*amount),65-(int)(12*amount),224-(int)(17*amount)):Color.FromArgb(32,ForeColor);
    using(var b=new SolidBrush(fill))g.FillPath(b,shape);
    if(Focused&&ShowFocusCues)using(var pen=new Pen(Color.MediumPurple,2*u))g.DrawPath(pen,shape);
   }
   if(CloseIcon){
    using(var pen=new Pen(ForeColor,1.6f*u)){
     pen.StartCap=pen.EndCap=LineCap.Round;
     g.DrawLine(pen,9*u,9*u,19*u,19*u);g.DrawLine(pen,19*u,9*u,9*u,19*u);
    }
   }else TextRenderer.DrawText(g,Text,Font,ClientRectangle,Enabled?Color.White:ForeColor,TextFormatFlags.HorizontalCenter|TextFormatFlags.VerticalCenter);
  }
 }
 class Card:Form {
  public float unit;
  public int px(int v){return (int)Math.Round(v*unit);}
  Rectangle box(int x,int y,int w,int h){return new Rectangle(px(x),px(y),px(w),px(h));}
  public Label hint;
  public TextBox details,preview;
  public ActionButton apply;
  public CheckBox context;
  public LinkLabel issue;
  static readonly Regex unclear=new Regex(@"\b(?:(the|please|and|to|of|for) +\1|in order to|due to the fact that|make (?:it|this) better|asap|soon|(?:a few|some|several) (?:ideas|examples|options))\b",RegexOptions.IgnoreCase);
  void checkText(){
   var match=unclear.Match(preview.Text);
   issue.Visible=match.Success;
   if(!match.Success)return;
   string word=match.Value.ToLowerInvariant();
   string fix=match.Groups[1].Success?match.Groups[1].Value:word=="in order to"?"to":word=="due to the fact that"?"because":null;
   if(fix!=null&&Char.IsUpper(match.Value[0]))fix=Char.ToUpper(fix[0])+fix.Substring(1);
   issue.Text=fix!=null?"Replace “"+match.Value+"” with “"+fix+"”":
    word.StartsWith("make ")?"What should improve?":word=="soon"||word=="asap"?"Specify a deadline":"How many do you need?";
   issue.Tag=fix;
  }
  Color line,field,muted;
  Icon logo;
  Label caption(string text,int y){
   return new Label{Text=text,Bounds=box(20,y,y==202?50:288,22),Font=new Font("Segoe UI",13*unit,FontStyle.Bold,GraphicsUnit.Pixel)};
  }
  TextBox input(int y,int height,string name){
   var t=new TextBox{Multiline=true,MaxLength=0,BorderStyle=BorderStyle.None,Bounds=box(32,y+10,264,height-20),BackColor=field,ForeColor=ForeColor,AccessibleName=name};
   // Keep the viewport on whole lines at fractional display scales.
   int lineHeight=TextRenderer.MeasureText("Ag",Font,Size.Empty,TextFormatFlags.NoPadding).Height;
   int rows=y==226?3:2;
   t.Height=rows*lineHeight;
   t.Enter+=(a,b)=>Invalidate();t.Leave+=(a,b)=>Invalidate();
   return t;
  }
#if TEST
  public void SimulateDeactivation(){OnDeactivate(EventArgs.Empty);}
#endif
  public Card(string raw){
   using(var g=CreateGraphics())unit=g.DpiX/96f;
   bool dark=true;
   try{dark=(int)Microsoft.Win32.Registry.GetValue(@"HKEY_CURRENT_USER\Software\Microsoft\Windows\CurrentVersion\Themes\Personalize","AppsUseLightTheme",0)==0;}catch{}
#if TEST
   if(test){unit=1.5f;dark=Environment.GetEnvironmentVariable("PD_LIGHT")!="1";}
#endif
   AutoScaleMode=AutoScaleMode.None;DoubleBuffered=true;
   Text="PromptDoctor";ShowInTaskbar=false;TopMost=true;FormBorderStyle=FormBorderStyle.None;
   StartPosition=FormStartPosition.Manual;ClientSize=new Size(px(328),px(411));
   BackColor=dark?Color.FromArgb(32,31,39):Color.White;
   ForeColor=dark?Color.FromArgb(250,248,255):Color.FromArgb(32,29,43);
   line=dark?Color.FromArgb(72,69,83):Color.FromArgb(225,221,235);
   muted=dark?Color.FromArgb(199,194,214):Color.FromArgb(91,85,110);
   field=dark?Color.FromArgb(40,39,49):Color.FromArgb(248,247,252);
   Font=new Font("Segoe UI",14*unit,FontStyle.Regular,GraphicsUnit.Pixel);
   using(var path=rounded(ClientRectangle,px(22)))Region=new Region(path);
   logo=new Icon(Path.Combine(root,"PromptDoctor.ico"),px(24),px(24));
   Disposed+=(a,b)=>logo.Dispose();
   var brand=new Label{Text="PromptDoctor",Bounds=box(49,17,200,26),Font=new Font("Segoe UI",16*unit,FontStyle.Bold,GraphicsUnit.Pixel)};
   var close=new ActionButton{Bounds=box(284,14,28,28),CloseIcon=true,AccessibleName="Close",Cursor=Cursors.Hand,TabIndex=3};
   close.Click+=(a,b)=>Close();
   hint=new Label{Text="",Bounds=box(20,54,288,42),ForeColor=muted,UseMnemonic=false,AutoEllipsis=true};
   details=input(132,58,"Additional requirements");details.TabIndex=0;
   preview=input(226,79,"Editable preview");preview.Text=raw;preview.TabIndex=1;
   apply=new ActionButton{Text="Rewrite",Bounds=box(19,352,290,40),Enabled=false,Cursor=Cursors.Hand,TabIndex=2,Font=new Font("Segoe UI",14*unit,FontStyle.Bold,GraphicsUnit.Pixel)};
   context=new CheckBox{Text="Use this chat’s context",Bounds=box(21,313,285,30),TabIndex=2,Cursor=Cursors.Hand};
   apply.TabIndex=3;close.TabIndex=4;
   issue=new LinkLabel{Bounds=box(72,201,236,23),LinkColor=dark?Color.FromArgb(200,174,255):Color.FromArgb(97,51,183),TextAlign=ContentAlignment.MiddleRight,AutoEllipsis=true,Font=new Font("Segoe UI",12*unit,GraphicsUnit.Pixel)};
   issue.LinkClicked+=(a,b)=>{
    var m=unclear.Match(preview.Text);
    if(!m.Success)return;
    preview.Focus();preview.Select(m.Index,m.Length);preview.ScrollToCaret();
    if(issue.Tag is string)preview.SelectedText=(string)issue.Tag;
   };
   preview.TextChanged+=(a,b)=>checkText();
   Controls.AddRange(new Control[]{issue,hint,details,preview,apply,context,brand,close,caption("Add context",108),caption("Draft",202)});
   if(raw.Length>110||raw.Contains("\n")){
    int rowSize=TextRenderer.MeasureText("Ag",Font,Size.Empty,TextFormatFlags.NoPadding).Height;
    int extra=rowSize*Math.Max(0,Math.Min(6,(Screen.FromPoint(Cursor.Position).WorkingArea.Height-Height-px(16))/rowSize));
    preview.ScrollBars=ScrollBars.Vertical;preview.Height+=extra;
    context.Top+=extra;apply.Top+=extra;Height+=extra;
    using(var outline=rounded(ClientRectangle,px(22)))Region=new Region(outline);
   }
   checkText();
   MouseDown+=(a,e)=>{foreach(var t in new[]{details,preview}){var r=t.Bounds;r.Inflate(px(12),px(10));if(r.Contains(e.Location))t.Focus();}};
  }
  public void showHint(string text){
   hint.Text=text;
   int height=TextRenderer.MeasureText(text,hint.Font,new Size(hint.Width-px(5),0),TextFormatFlags.WordBreak|TextFormatFlags.NoPrefix).Height+px(4);
   var area=Screen.FromControl(this).WorkingArea;
   int delta=Math.Min(height-hint.Height,Math.Max(0,area.Height-Height));
   if(delta==0)return;
   SuspendLayout();
   foreach(Control c in Controls)if(c.Top>hint.Top)c.Top+=delta;
   hint.Height+=delta;
   SetBounds(Left,Math.Max(area.Top,Top-delta),Width,Height+delta);
   using(var path=rounded(ClientRectangle,px(22)))Region=new Region(path);
   ResumeLayout();Invalidate();
  }
  protected override void OnPaint(PaintEventArgs e){
   var g=e.Graphics;g.SmoothingMode=SmoothingMode.AntiAlias;
   using(var path=rounded(new RectangleF(1,1,Width-2,Height-2),px(22)))
   using(var pen=new Pen(line,unit))g.DrawPath(pen,path);
   g.DrawIcon(logo,box(19,17,23,23));
   foreach(var t in new[]{details,preview}){
    var r=t.Bounds;r.Inflate(px(12),px(10));
    using(var path=rounded(r,px(12)))
    using(var brush=new SolidBrush(field))
    using(var pen=new Pen(t.Focused?Color.FromArgb(165,119,255):line,t.Focused?2*unit:unit)){
     g.FillPath(brush,path);g.DrawPath(pen,path);
    }
   }
  }
 }
 void open(){
  if(panel!=null||editor==null||GetForegroundWindow()!=owner)return;
  var target=editor;var hwnd=owner;
  string raw;
  try{if(!allowed(hwnd)||!IsDescendant(target,hwnd)||!target.Equals(AE.FocusedElement))return;raw=fullDraft(target);}catch(Exception ex){
   if(ex.Message.StartsWith("This editor may")||ex.Message.StartsWith("Conflicting editor"))
    tray.ShowBalloonTip(3500,"PromptDoctor",ex.Message,ToolTipIcon.Info);
   return;
  }
  var f=new Card(raw);panel=f;
  var area=Screen.FromHandle(hwnd).WorkingArea;
  f.Location=new Point(Math.Max(area.Left,Math.Min(area.Right,Right)-f.Width),Math.Max(area.Top,Math.Min(area.Bottom-f.Height,Top-f.Height)));
  var details=f.details;var preview=f.preview;var apply=f.apply;
  bool canUndo=last!=null&&IsDescendant(target,hwnd)&&DateTime.UtcNow<=restoreUntil&&Automation.Compare(last,target)&&clean(after)==clean(raw);
  if(canUndo){details.Enabled=false;preview.Text=before;apply.Text="Undo";apply.Enabled=true;}
  details.TextChanged+=(s,a)=>{apply.Enabled=details.Text.Trim().Length>0||preview.Text!=raw;apply.Text="Rewrite";};
  preview.TextChanged+=(s,a)=>{apply.Enabled=preview.Text.Length>0&&(preview.Text!=raw||details.Text.Trim().Length>0);apply.Text="Rewrite";};
  if(canUndo)f.issue.Hide();
  f.context.Enabled=!canUndo&&!raw.Contains(ContextHint);
  f.context.CheckedChanged+=(s,a)=>{
   var suffix=" "+ContextHint;
   if(f.context.Checked){
    if(!preview.Text.Contains(ContextHint)){int start=preview.SelectionStart;preview.AppendText(suffix);preview.SelectionStart=start;preview.ScrollToCaret();}
   }else if(preview.Text.EndsWith(suffix,StringComparison.Ordinal)){
    preview.Text=preview.Text.Substring(0,preview.Text.Length-suffix.Length);
   }
  };
  bool applying=false;
  apply.Click+=(s,a)=>{
   if(applying)return;
   try{
    if(GetForegroundWindow()!=f.Handle&&GetForegroundWindow()!=hwnd){f.showHint("Review window lost focus");return;}
    var replacement=preview.Text+(details.Text.Trim().Length>0?"\r\n"+details.Text.Trim():"");
    applying=true;
#if TEST
    if(test)f.SimulateDeactivation();
    if(f.IsDisposed)throw new Exception("Closed during apply");
#endif
    replace(target,hwnd,raw,replacement);
    before=raw;after=replacement;last=target;
    restoreUntil=DateTime.UtcNow.AddMinutes(2);f.Close();
    if(GetForegroundWindow()==hwnd)target.SetFocus();
   }catch(Exception ex){if(!f.IsDisposed){f.showHint(ex.Message);apply.Enabled=false;}}
   finally{applying=false;}
  };
  f.FormClosed+=(s,a)=>{panel=null;reset();};
  f.Deactivate+=(s,a)=>{if(!applying)f.Close();};
  f.KeyPreview=true;f.KeyDown+=(s,a)=>{if(a.KeyCode==Keys.Escape)f.Close();};
  f.showHint(canUndo?"Restore your last draft or edit it below.":"Your chat applies context when you send.");
  f.ActiveControl=canUndo?preview:details;
  Hide();frame.Stop();f.Show();f.Activate();
 }
 Inline(){
  FormBorderStyle=FormBorderStyle.None;TopMost=true;ShowInTaskbar=false;DoubleBuffered=true;
  Size=new Size(42,42);StartPosition=FormStartPosition.Manual;
  Cursor=Cursors.Hand;Click+=(s,a)=>open();frame.Tick+=(s,a)=>{if(!Visible||owner!=GetForegroundWindow()||!paintOrb())reset();};
  watch.Tick+=(s,a)=>scan();
  tray.Icon=new Icon(Path.Combine(root,"PromptDoctor.ico"));tray.Text="PromptDoctor · ChatGPT and Codex";
  var menu=new ContextMenuStrip();
  menu.Items.Add("Open companion",null,(s,a)=>Process.Start(Path.Combine(root,"desktop.html")));
  menu.Items.Add("Exit PromptDoctor",null,(s,a)=>{tray.Visible=false;tray.Dispose();Application.Exit();});
  tray.ContextMenuStrip=menu;tray.Visible=true;watch.Start();
 }
 [STAThread]static void Main(string[] args){
  SetProcessDPIAware();Application.EnableVisualStyles();
#if TEST
  if(args.Length==1&&args[0]=="--verify"){
   try{test=true;System.Threading.Thread.Sleep(450);
   var h=Process.GetProcessesByName("PDFixture").Single().MainWindowHandle;
   if(h==IntPtr.Zero)throw new Exception("No fixture HWND");var e=AE.FromHandle(h).FindFirst(TreeScope.Descendants,new PropertyCondition(AE.ControlTypeProperty,ControlType.Edit));
   if(e==null)throw new Exception("No fixture edit");if(!valid(e,h,"Tuesday only"))throw new Exception("Allowed="+allowed(h)+" descendant="+IsDescendant(e,h)+" writable="+(pattern(e)!=null)+" length="+(pattern(e)==null?0:pattern(e).Current.Value.Length)); replace(e,h,"Tuesday only","Tuesday only. No emojis.");
   if(valid(e,h,"Tuesday only"))throw new Exception("stale");
   replace(e,h,"Tuesday only. No emojis.","Tuesday only");
   var boundary=new string('z',2000);
   replace(e,h,"Tuesday only",boundary);
   replace(e,h,boundary,"Tuesday only");
   var longDraft="Please please keep "+new string('x',40000)+" end marker";
   replace(e,h,"Tuesday only",longDraft);
   using(var card=new Card(fullDraft(e))){
    if(card.preview.Text!=longDraft||!card.issue.Text.Contains("Replace"))throw new Exception("Long preview or flag failed");
    card.preview.AppendText(" unchanged");
    replace(e,h,longDraft,card.preview.Text);
    if(!valid(e,h,longDraft+" unchanged"))throw new Exception("Long prompt lost text");
    replace(e,h,longDraft+" unchanged","Tuesday only");
   }
   using(var app=new Inline()){
    e.SetFocus();Application.DoEvents();app.scan();
    if(!app.Visible)throw new Exception("Orb not shown");
    app.OnClick(EventArgs.Empty);Application.DoEvents();
    if(app.panel==null)throw new Exception("Panel not shown");
    foreach(var button in app.panel.Controls.OfType<ActionButton>())button.verifyHover();
    var boxes=app.panel.Controls.OfType<TextBox>().ToArray();
    boxes[1].Text="Tuesday only. Keep it brief.";
    var toggle=((Card)app.panel).context;
    toggle.Checked=true;
    if(boxes[1].Text!="Tuesday only. Keep it brief. "+ContextHint)throw new Exception("Context missing");
    toggle.Checked=false;
    if(boxes[1].Text!="Tuesday only. Keep it brief.")throw new Exception("Context removal");
    boxes[1].Text="Please please keep Tuesday only.";
    using(var bmp=new Bitmap(app.panel.Width,app.panel.Height)){
     app.panel.DrawToBitmap(bmp,new Rectangle(0,0,bmp.Width,bmp.Height));
     bmp.Save("panel-test.png",System.Drawing.Imaging.ImageFormat.Png);
    }
    boxes[1].Text="Tuesday only. Keep it brief.";toggle.Checked=true;
    app.panel.Controls.OfType<ActionButton>().Single(b=>!b.CloseIcon).PerformClick();Application.DoEvents();
    if(!valid(e,h,"Tuesday only. Keep it brief. "+ContextHint))throw new Exception("Rewrite failed "+(app.panel==null?"closed":((Card)app.panel).hint.Text));
    e.SetFocus();Application.DoEvents();app.scan();app.OnClick(EventArgs.Empty);Application.DoEvents();
    var btn=app.panel.Controls.OfType<ActionButton>().Single(b=>!b.CloseIcon);
    if(btn.Text!="Undo")throw new Exception("Undo missing");
    btn.PerformClick();
    if(!valid(e,h,"Tuesday only"))throw new Exception("Undo failed");
    app.tray.Dispose();
   }
   }catch(Exception ex){File.WriteAllText("fixture-error.txt",ex.ToString());Environment.ExitCode=1;}return;
  }
#endif
  using(var guard=new System.Threading.Mutex(false,"Local\\PromptDoctorInline")){
   if(!guard.WaitOne(0))return;
   using(var app=new Inline())Application.Run();
  }
 }
}

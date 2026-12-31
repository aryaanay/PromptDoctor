using System.Windows.Forms;
class Fixture{
 [System.STAThread]static void Main(){
 var f=new Form{Text="PromptDoctor synthetic verification"};
 f.Controls.Add(new TextBox{Text="Tuesday only",Dock=DockStyle.Fill,Multiline=false,MaxLength=0});
 var timer=new Timer{Interval=200};timer.Tick+=(s,a)=>{timer.Stop();f.Show();f.Activate();var child=System.Diagnostics.Process.Start(System.IO.Path.Combine(System.AppDomain.CurrentDomain.BaseDirectory,"PromptDoctorTest.exe"),"--verify"); var poll=new Timer{Interval=120};poll.Tick+=(u,b)=>{if(child.HasExited){System.Environment.ExitCode=child.ExitCode;f.Close();}};poll.Start();};timer.Start(); Application.Run(f);
 }
}

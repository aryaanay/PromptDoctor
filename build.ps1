param([switch]$TestBuild)
$ErrorActionPreference='Stop'
$fw=Join-Path $env:WINDIR 'Microsoft.NET\Framework64\v4.0.30319'
Push-Location $PSScriptRoot
try {
 $output=if($TestBuild){'PromptDoctorTest.exe'}else{'PromptDoctor.exe'}
 $flag=if($TestBuild){"/define:TEST"}else{"/define:RELEASE"}
 & "$fw\csc.exe" $flag /nologo /target:winexe "/out:$output" /win32icon:PromptDoctor.ico "/r:$fw\WPF\WindowsBase.dll" "/r:$fw\WPF\UIAutomationClient.dll" "/r:$fw\WPF\UIAutomationTypes.dll" /r:System.Web.Extensions.dll /r:Microsoft.VisualBasic.dll Inline.cs
 if($LASTEXITCODE){throw 'Build failed'}
 if($TestBuild){
  & "$fw\csc.exe" /nologo /target:winexe /out:PDFixture.exe Fixture.cs
  if($LASTEXITCODE){throw 'Fixture build failed'}
 }
}finally{Pop-Location}

; Inno Setup Script for Claude Certification Study & Tutorial Tool
; Compiles dist-win/ into a standalone Windows Setup.exe Installer

#define MyAppName "Claude Certification Study Guide"
#define MyAppVersion "1.0.0"
#define MyAppPublisher "technoscope.co.in"
#define MyAppURL "https://github.com/amitkpconsulting-spec/"
#define MyAppExeName "Launch-Claude-Cert-Guide.cmd"

[Setup]
AppId={{9BC57E01-A329-4C75-924E-2FACF3F5B20A}
AppName={#MyAppName}
AppVersion={#MyAppVersion}
AppPublisher={#MyAppPublisher}
AppPublisherURL={#MyAppURL}
AppSupportURL={#MyAppURL}
AppUpdatesURL={#MyAppURL}
DefaultDirName={autopf}\{#MyAppName}
DefaultGroupName={#MyAppName}
DisableProgramGroupPage=yes
PrivilegesRequiredOverridesAllowed=dialog
OutputDir=..\release-win
OutputBaseFilename=Claude-Cert-Guide-Setup-{#MyAppVersion}
Compression=lzma2
SolidCompression=yes
WizardStyle=modern

[Languages]
Name: "english"; MessagesFile: "compiler:Default.isl"

[Tasks]
Name: "desktopicon"; Description: "{cm:CreateDesktopIcon}"; GroupDescription: "{cm:AdditionalIcons}"; Flags: unchecked

[Files]
Source: "..\dist-win\*"; DestDir: "{app}"; Flags: ignoreversion recursesubdirs createallsubdirs

[Icons]
Name: "{group}\{#MyAppName}"; Filename: "{app}\Claude-Cert-Guide-Desktop.vbs"; WorkingDir: "{app}"
Name: "{group}\{cm:UninstallProgram,{#MyAppName}}"; Filename: "{uninstallexe}"
Name: "{autodesktop}\{#MyAppName}"; Filename: "{app}\Claude-Cert-Guide-Desktop.vbs"; WorkingDir: "{app}"; Tasks: desktopicon

[Run]
Filename: "{app}\{#MyAppExeName}"; Description: "{cm:LaunchProgram,{#StringChange(MyAppName, '&', '&&')}}"; Flags: shellexec postinstall skipifsilent

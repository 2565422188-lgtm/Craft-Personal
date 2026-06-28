$wsh = New-Object -ComObject WScript.Shell
$wsh.Run("cmd.exe /c cd /d ""C:\Users\25654\Documents\Craft-Personal\tammy-portfolio"" && npx vite --port 3000 --host 127.0.0.1", 0, $false)
Start-Sleep -Seconds 6

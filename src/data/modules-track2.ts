import type { Module } from './types';

export const track2Modules: Module[] = [
  {
    id: 'mod-07',
    title: 'PowerShell Foundations — Pipeline, Loops, Functions, Error Handling',
    shortTitle: 'PowerShell Foundations',
    track: 'Automation & Scripting',
    trackNumber: 2,
    moduleNumber: 7,
    description: 'Build a solid PowerShell foundation: the pipeline, objects, loops, conditionals, functions, modules, error handling with Try/Catch, and writing production-quality scripts.',
    whyItMatters: 'PowerShell is the single highest-ROI skill gap to close. Interviewers at ₹8-12 LPA level expect you to write scripts live. Zero PowerShell = automatic disqualification in most senior roles.',
    estimatedHours: 14,
    prerequisites: ['mod-01'],
    unlocks: 'Unlocks PowerShell for Admins and DSC modules',
    objectives: [
      'Understand PowerShell objects vs text — use Select-Object, Where-Object, Sort-Object, ForEach-Object',
      'Write functions with parameters, parameter validation, and CmdletBinding',
      'Implement Try/Catch/Finally with $Error and $_ for proper error handling',
      'Use Get-Help, Get-Command, Get-Member fluently',
      'Read and write CSV, JSON, and XML with Import-Csv, ConvertTo-Json etc.',
      'Write scripts with proper parameter blocks, verbose output, and error handling',
      'Use regular expressions with Select-String and -match/-replace',
      'Understand PowerShell remoting (Enter-PSSession, Invoke-Command)',
    ],
    resources: [
      {
        type: 'youtube',
        title: 'PowerShell Master Class — John Savill (Complete Series)',
        url: 'https://www.youtube.com/watch?v=ZOoCaWyifmI',
        embedId: 'sQm4zRvvX58',
        description: '10-part masterclass covering all foundations. Best free PowerShell course on YouTube.',
      },
      {
        type: 'youtube',
        title: 'PowerShell in a Month of Lunches — Adam Driscoll',
        url: 'https://www.youtube.com/watch?v=bPt6DH8NYPY',
        embedId: 'UVUd9_k9C6A',
        description: 'Structured video series based on the best-selling PowerShell book',
      },
      {
        type: 'youtube',
        title: 'PowerShell Error Handling Deep Dive',
        url: 'https://www.youtube.com/watch?v=IHrGresKu2w',
        embedId: 'AgBv_BOb8mQ',
        description: 'Try/Catch/Finally, $ErrorActionPreference, -ErrorVariable, terminating vs non-terminating errors',
      },
      {
        type: 'course',
        title: 'PowerShell 7 for Beginners — Microsoft Learn',
        url: 'https://learn.microsoft.com/en-us/training/paths/powershell/',
        description: 'Free structured learning path from Microsoft',
      },
      {
        type: 'blog',
        title: 'PowerShell Best Practices and Style Guide',
        url: 'https://poshcode.gitbook.io/powershell-practice-and-style/',
        description: 'Community-agreed style guide for writing readable, maintainable PowerShell',
      },
      {
        type: 'blog',
        title: 'Adam the Automator — PowerShell Tutorials',
        url: 'https://adamtheautomator.com/powershell/',
        description: 'Excellent practical guides: functions, modules, error handling, remoting',
      },
      {
        type: 'book',
        title: 'Learn PowerShell in a Month of Lunches (4th Ed.) — Don Jones & Jeff Hicks',
        url: 'https://www.manning.com/books/learn-powershell-in-a-month-of-lunches',
        description: 'The definitive beginner-to-intermediate PowerShell book. Chapters 1-20 cover all foundations.',
      },
    ],
    labs: [
      {
        id: 'lab-07-01',
        title: 'Pipeline and object manipulation',
        estimatedMinutes: 60,
        prerequisites: ['PowerShell 5.1 or 7.x installed'],
        steps: [
          { step: 1, title: 'Explore object properties with Get-Member', description: 'Use Get-Process and discover all its properties and methods. Practice selecting, sorting, and filtering.', commands: ['Get-Process | Get-Member', 'Get-Process | Select-Object Name, CPU, WorkingSet | Sort-Object CPU -Descending | Select-Object -First 10', 'Get-Process | Where-Object {$_.WorkingSet -gt 100MB} | Select-Object Name, @{Name="MB";Expression={[math]::Round($_.WorkingSet/1MB,1)}}'] },
          { step: 2, title: 'Work with CSV and JSON', description: 'Export process data to CSV, import it back, and convert to JSON.', commands: ['Get-Process | Select-Object Name, CPU, Id | Export-Csv "C:\\processes.csv" -NoTypeInformation', 'Import-Csv "C:\\processes.csv" | Where-Object {$_.CPU -gt 1}', 'Get-Service | Select-Object Name, Status | ConvertTo-Json | Out-File "C:\\services.json"'] },
          { step: 3, title: 'ForEach-Object vs foreach loop', description: 'Create a list of server names and ping each one, building a results object.', commands: ['$servers = "DC1","DC2","FS1"', '$results = $servers | ForEach-Object {', '    $ping = Test-NetConnection -ComputerName $_ -InformationLevel Quiet', '    [PSCustomObject]@{ Server = $_; Online = $ping; Timestamp = Get-Date }', '}', '$results | Format-Table -AutoSize'] },
        ],
        verificationCommands: [
          'Get-Content "C:\\processes.csv" | Measure-Object -Line',
          '(Get-Content "C:\\services.json" | ConvertFrom-Json).Count',
        ],
        breakItDrill: 'Run a command that generates an error and capture it: `Get-Item "C:\\doesnotexist.txt" -ErrorVariable myErr -ErrorAction SilentlyContinue`. Then examine `$myErr[0]` to see the full error record properties.',
      },
      {
        id: 'lab-07-02',
        title: 'Write a production-quality function with error handling',
        estimatedMinutes: 75,
        prerequisites: ['Lab-07-01 completed'],
        steps: [
          { step: 1, title: 'Create a function scaffold', description: 'Write a function Get-ServerHealth with proper CmdletBinding, parameter validation, and verbose output.', commands: [`function Get-ServerHealth {
  [CmdletBinding()]
  param(
    [Parameter(Mandatory, ValueFromPipeline)]
    [ValidateNotNullOrEmpty()]
    [string[]]$ComputerName,

    [int]$TimeoutMs = 1000
  )
  begin {
    Write-Verbose "Starting server health check at $(Get-Date)"
  }
  process {
    foreach ($computer in $ComputerName) {
      try {
        $ping = Test-NetConnection -ComputerName $computer -InformationLevel Quiet -WarningAction SilentlyContinue
        $os = if ($ping) { Get-CimInstance -ClassName Win32_OperatingSystem -ComputerName $computer -ErrorAction Stop } else { $null }
        [PSCustomObject]@{
          ComputerName  = $computer
          Online        = $ping
          OS            = $os?.Caption
          FreeMemoryGB  = if ($os) { [math]::Round($os.FreePhysicalMemory/1MB, 2) } else { 'N/A' }
          LastBoot      = $os?.LastBootUpTime
          Timestamp     = Get-Date
        }
      }
      catch {
        Write-Warning "Failed to query $computer : $($_.Exception.Message)"
        [PSCustomObject]@{
          ComputerName = $computer
          Online       = $false
          Error        = $_.Exception.Message
          Timestamp    = Get-Date
        }
      }
    }
  }
  end {
    Write-Verbose "Health check completed at $(Get-Date)"
  }
}`] },
          { step: 2, title: 'Test the function', description: 'Call the function with pipeline input and export to CSV.', commands: ['"DC1","DC2","nonexistentserver" | Get-ServerHealth -Verbose | Format-Table', '"DC1","DC2" | Get-ServerHealth | Export-Csv "C:\\ServerHealth_$(Get-Date -Format yyyyMMdd).csv" -NoTypeInformation'] },
        ],
        verificationCommands: [
          'Get-Command Get-ServerHealth',
          'Get-Help Get-ServerHealth -Full',
        ],
        breakItDrill: 'Remove the `try/catch` block and test with an unreachable server. Observe the unhandled exception. Re-add error handling and compare the output — the function should gracefully report the failure instead of terminating.',
      },
    ],
    miniProject: {
      title: 'PowerShell Foundations Script Collection',
      description: 'Write 5 utility scripts demonstrating your foundations mastery: (1) Get-ServerReport — pings a list of servers from a CSV and outputs a health report. (2) Search-EventLog — queries Event Viewer across multiple computers for a specific Event ID. (3) Get-DiskSpace — reports disk usage across a list of servers with color-coded warnings. (4) New-LabUser — creates a new AD user from parameters. (5) Export-ADReport — exports all AD users with their group memberships to CSV.',
      deliverable: 'Push all 5 scripts to a public GitHub repo. Each must have a comment block header with Synopsis, Description, Parameters, and Example. Paste the repo URL here.',
    },
    quizQuestions: [
      {
        id: 'q-07-01',
        question: 'What does the PowerShell pipeline pass between commands?',
        type: 'multiple-choice',
        options: ['Text strings separated by newlines', 'Objects with properties and methods', 'Binary data streams', 'XML formatted output'],
        correctAnswer: 1,
        explanation: 'PowerShell passes full .NET objects through the pipeline — not text like Unix shells. This means downstream cmdlets receive structured data with named properties (e.g., a Get-Process object has .Name, .Id, .CPU properties), not just text to parse.',
      },
      {
        id: 'q-07-02',
        question: 'What is the correct way to catch a specific terminating error in PowerShell?',
        type: 'multiple-choice',
        options: [
          'if ($Error) { ... }',
          'try { ... } catch [System.Exception] { ... }',
          'trap { ... }',
          '-ErrorAction Stop is not needed; all errors are terminating',
        ],
        correctAnswer: 1,
        explanation: 'try/catch/finally is the modern, preferred approach. The catch block can type the exception class to catch specific errors. IMPORTANT: many PowerShell cmdlets generate non-terminating errors by default — add -ErrorAction Stop to convert them to terminating errors that try/catch can catch.',
      },
      {
        id: 'q-07-03',
        question: 'What does [CmdletBinding()] do when added to a function?',
        type: 'multiple-choice',
        options: [
          'It makes the function run faster by pre-compiling it',
          'It promotes the function to an advanced function with -Verbose, -Debug, -ErrorAction, -WhatIf support and parameter binding',
          'It requires the caller to run as Administrator',
          'It adds automatic documentation to the function',
        ],
        correctAnswer: 1,
        explanation: '[CmdletBinding()] turns a regular function into an "advanced function" that behaves like a compiled cmdlet. You get: -Verbose, -Debug, -ErrorAction, -WarningAction, -WhatIf (with SupportsShouldProcess), -Confirm, and pipeline binding features.',
      },
      {
        id: 'q-07-04',
        question: 'What is the difference between ForEach-Object and the foreach() statement?',
        type: 'multiple-choice',
        options: [
          'No difference — they are identical',
          'ForEach-Object works in the pipeline and processes objects one at a time; foreach() requires the entire collection in memory first',
          'foreach() is deprecated in PowerShell 7',
          'ForEach-Object is faster for large collections',
        ],
        correctAnswer: 1,
        explanation: 'ForEach-Object is a pipeline cmdlet — objects stream through it one at a time (low memory). The foreach() statement requires loading the entire collection into a variable first. For large datasets (millions of lines), ForEach-Object is memory-efficient. For small collections, foreach() is actually faster due to less pipeline overhead.',
      },
      {
        id: 'q-07-05',
        question: 'How do you create a custom object with named properties in PowerShell?',
        type: 'multiple-choice',
        options: [
          'New-Object PSObject -Properties @{Name="X"; Value=1}',
          '[PSCustomObject]@{ Name = "X"; Value = 1 }',
          'Create-Object -Type Custom @{Name="X"}',
          'Both A and B work identically',
        ],
        correctAnswer: 1,
        explanation: '[PSCustomObject]@{} is the modern, faster syntax (PS 3+) for creating custom objects. New-Object PSObject -Property @{} is the older equivalent and is slower. [PSCustomObject] preserves property insertion order; New-Object does not.',
      },
    ],
    interviewQuestions: [
      {
        id: 'iq-07-01',
        question: 'Write a PowerShell one-liner that gets all stopped services on a remote computer and starts them.',
        modelAnswer: '`Get-Service -ComputerName DC1 | Where-Object {$_.Status -eq "Stopped" -and $_.StartType -eq "Automatic"} | Start-Service` — but I\'d add a Where-Object filter for StartType -eq Automatic to avoid starting intentionally disabled services. For remote computers, I\'d use `Invoke-Command -ComputerName DC1 -ScriptBlock { Get-Service | Where-Object {$_.Status -eq "Stopped" -and $_.StartType -eq "Automatic"} | Start-Service }` since Get-Service\'s -ComputerName doesn\'t pipe to Start-Service cleanly.',
      },
      {
        id: 'iq-07-02',
        question: 'What is the difference between -ErrorAction Stop, SilentlyContinue, and Continue?',
        modelAnswer: 'Continue (default): write an error to the error stream, show it in red, continue execution. SilentlyContinue: suppress the error display and continue — the error is still written to $Error but nothing is shown. Stop: convert the non-terminating error to a terminating error — this makes try/catch work. Use Stop inside try blocks when you want to catch cmdlet errors. Use SilentlyContinue when testing something that might fail (Test-Path style checks) and you handle the null return yourself.',
      },
    ],
    xpReward: 500,
    badgeId: 'badge-07',
    position: { x: 400, y: 650 },
  },
  {
    id: 'mod-08',
    title: 'PowerShell for Admins — AD Module, Bulk Provisioning, Reporting, Auditing',
    shortTitle: 'PowerShell for Admins',
    track: 'Automation & Scripting',
    trackNumber: 2,
    moduleNumber: 8,
    description: 'Apply PowerShell to real Windows admin tasks: bulk AD operations with the ActiveDirectory module, file system auditing, scheduled reporting, and building reusable admin scripts.',
    whyItMatters: 'This is where PowerShell becomes a career differentiator. A portfolio of real AD automation scripts on GitHub is worth more than any certification in Wintel interviews.',
    estimatedHours: 14,
    prerequisites: ['mod-07', 'mod-02'],
    unlocks: 'Unlocks DSC module, Capstone 2, and high-value resume bullets',
    objectives: [
      'Use the ActiveDirectory PowerShell module to query and manage AD objects',
      'Write a bulk user creation script from CSV input',
      'Build a stale computer account cleanup script with reporting',
      'Audit NTFS permissions across file shares with PowerShell',
      'Generate scheduled email reports using Send-MailMessage or Graph API',
      'Query Windows Event Log for security events (logon, account lockout)',
      'Manage Active Directory groups programmatically (sync from HR CSV)',
      'Build a password expiry notification system',
    ],
    resources: [
      {
        type: 'youtube',
        title: 'PowerShell Active Directory Administration — Adam the Automator',
        url: 'https://www.youtube.com/watch?v=0PgcB2qppo8',
        embedId: 'MCM4W2xFjCw',
        description: 'Practical AD automation: users, groups, computers — with real scripts',
      },
      {
        type: 'youtube',
        title: 'Automate Active Directory with PowerShell — IT Career Questions',
        url: 'https://www.youtube.com/watch?v=-zDXTLiX_wk',
        embedId: 'yD3u6N4z0Lc',
        description: 'Bulk user creation, reporting, and group management automation',
      },
      {
        type: 'mslearn',
        title: 'Automate Active Directory administration with Windows PowerShell',
        url: 'https://learn.microsoft.com/en-us/training/modules/automate-active-directory-administration-windows-powershell/',
        description: 'Official MS Learn module on AD PowerShell automation',
      },
      {
        type: 'blog',
        title: 'The Complete Guide to Active Directory PowerShell — Adam the Automator',
        url: 'https://adamtheautomator.com/active-directory-powershell/',
        description: 'Comprehensive reference covering every common AD task in PowerShell',
      },
      {
        type: 'blog',
        title: 'PowerShell Account Lockout Investigation Script',
        url: 'https://adamtheautomator.com/find-locked-out-users-in-active-directory-powershell/',
        description: 'Script to find the source of account lockouts using Security Event Log',
      },
    ],
    labs: [
      {
        id: 'lab-08-01',
        title: 'Bulk AD user creation from CSV',
        estimatedMinutes: 60,
        prerequisites: ['AD DS running', 'ActiveDirectory PS module available'],
        steps: [
          { step: 1, title: 'Create the input CSV', description: 'Create a users.csv with FirstName, LastName, Department, Manager, Title columns for 10 users.', commands: ['$csv = @"', 'FirstName,LastName,Department,Title,Manager', 'Priya,Sharma,IT,Systems Engineer,admin', 'Ravi,Kumar,HR,HR Manager,admin', '"@', '$csv | Out-File "C:\\users.csv" -Encoding UTF8'] },
          { step: 2, title: 'Write the bulk creation script', description: 'Read the CSV and create AD users with proper attributes, random password, and force password change on first login.', commands: [`Import-Csv "C:\\users.csv" | ForEach-Object {
  $name = "$($_.FirstName) $($_.LastName)"
  $sam  = "$($_.FirstName[0])$($_.LastName)".ToLower()
  $upn  = "$sam@sunbeam.lab"
  $pass = ConvertTo-SecureString "Welcome@123!" -AsPlainText -Force

  try {
    New-ADUser -Name $name \`
      -GivenName $_.FirstName \`
      -Surname $_.LastName \`
      -SamAccountName $sam \`
      -UserPrincipalName $upn \`
      -Department $_.Department \`
      -Title $_.Title \`
      -Path "OU=Users,OU=Corp,DC=sunbeam,DC=lab" \`
      -AccountPassword $pass \`
      -ChangePasswordAtLogon $true \`
      -Enabled $true

    Write-Host "Created: $name ($sam)" -ForegroundColor Green
  }
  catch {
    Write-Warning "Failed to create $name : $($_.Exception.Message)"
  }
}`] },
        ],
        verificationCommands: [
          'Get-ADUser -Filter * -SearchBase "OU=Users,OU=Corp,DC=sunbeam,DC=lab" | Measure-Object',
          'Get-ADUser -Filter * -SearchBase "OU=Users,OU=Corp,DC=sunbeam,DC=lab" | Select-Object Name, SamAccountName, Enabled | Format-Table',
        ],
        breakItDrill: 'Introduce a duplicate SamAccountName in the CSV. Observe the error handling — does the script continue with other users? Improve the script to check if the user already exists before attempting creation and log duplicates to a separate CSV.',
      },
      {
        id: 'lab-08-02',
        title: 'Stale account report and cleanup',
        estimatedMinutes: 45,
        prerequisites: ['Lab-08-01 completed'],
        steps: [
          { step: 1, title: 'Find stale user accounts', description: 'Find all enabled users who have not logged in for 90+ days.', commands: ['$cutoff = (Get-Date).AddDays(-90)', 'Get-ADUser -Filter {Enabled -eq $true -and LastLogonDate -lt $cutoff} -Properties LastLogonDate, Department | Select-Object Name, SamAccountName, LastLogonDate, Department | Export-Csv "C:\\StaleUsers_$(Get-Date -Format yyyyMMdd).csv" -NoTypeInformation'] },
          { step: 2, title: 'Find stale computer accounts', description: 'Find computers that have not updated their password in 90+ days.', commands: ['$cutoff = (Get-Date).AddDays(-90)', 'Get-ADComputer -Filter {Enabled -eq $true -and PasswordLastSet -lt $cutoff} -Properties PasswordLastSet, LastLogonDate, OperatingSystem | Select-Object Name, OperatingSystem, PasswordLastSet, LastLogonDate | Export-Csv "C:\\StaleComputers_$(Get-Date -Format yyyyMMdd).csv" -NoTypeInformation'] },
          { step: 3, title: 'Disable stale accounts (with WhatIf first!)', description: 'Disable the stale accounts after reviewing the report. Always test with -WhatIf first.', commands: ['# REVIEW THE CSV FIRST BEFORE RUNNING THIS', 'Import-Csv "C:\\StaleUsers_$(Get-Date -Format yyyyMMdd).csv" | ForEach-Object { Disable-ADAccount -Identity $_.SamAccountName -WhatIf }', '# Remove -WhatIf only after review'] },
        ],
        verificationCommands: [
          'Import-Csv "C:\\StaleUsers_*.csv" | Measure-Object',
          'Get-ADUser -Filter {Enabled -eq $false} | Measure-Object',
        ],
        breakItDrill: 'Accidentally disable a "needed" service account (create one for this drill). Practice recovering it: `Enable-ADAccount -Identity "svc-backup"` and then audit why it appeared in the stale list (service accounts should have the "Password never expires" flag and a description noting when to review).',
      },
    ],
    miniProject: {
      title: 'GitHub PowerShell Admin Toolkit — First Release',
      description: 'Build and publish a GitHub repo called "ps-admin-toolkit" with at least 10 production-quality PowerShell scripts including: New-BulkADUsers, Get-StaleAccounts, Get-ADGroupReport, Test-ServerConnectivity, Get-DiskSpaceReport, Get-PasswordExpiryReport, Search-SecurityEvent, Get-NTFSPermissionReport, Sync-ADGroupFromCSV, Get-LockedOutUsers. Each script must have proper help documentation, error handling, and example usage.',
      deliverable: 'Public GitHub repo URL. Each script must pass `Get-Help <script> -Full` without errors.',
    },
    quizQuestions: [
      {
        id: 'q-08-01',
        question: 'What AD attribute stores the last domain login time for a user, and what is its limitation?',
        type: 'multiple-choice',
        options: [
          'LastLogon — replicated to all DCs immediately',
          'LastLogonDate — a calculated attribute that is replicated; LastLogon is per-DC and not replicated',
          'LastLogonTimestamp — updated every login but not replicated',
          'LogonCount — counts logins but not the timestamp',
        ],
        correctAnswer: 1,
        explanation: 'LastLogonDate is a replicated, calculated version of LastLogonTimestamp (which replicates every 9-14 days by default, not immediately). LastLogon (no "Date") is the accurate per-DC last logon time but is NOT replicated. For accurate stale account detection, query all DCs and take the most recent LastLogon across all of them.',
      },
      {
        id: 'q-08-02',
        question: 'What Get-ADUser filter syntax correctly finds all users whose DisplayName starts with "Priya"?',
        type: 'multiple-choice',
        options: [
          'Get-ADUser -Filter "DisplayName -like \'Priya*\'"',
          'Get-ADUser -Filter {DisplayName -like "Priya*"}',
          'Get-ADUser -SearchFilter "(displayName=Priya*)"',
          'Get-ADUser -LDAPFilter "(displayName=Priya*)"',
        ],
        correctAnswer: 1,
        explanation: 'Both the scriptblock {DisplayName -like "Priya*"} and string "DisplayName -like \'Priya*\'" work. The -LDAPFilter parameter takes raw LDAP filter syntax (option D also works). Scriptblock syntax is more readable for simple filters; -LDAPFilter is better for complex multi-condition filters.',
      },
      {
        id: 'q-08-03',
        question: 'Why should you never run bulk AD modification scripts without testing with -WhatIf first?',
        type: 'multiple-choice',
        options: [
          '-WhatIf makes the script run faster',
          '-WhatIf shows what WOULD happen without making changes, letting you verify scope before committing to destructive operations',
          '-WhatIf is required by AD module for compliance logging',
          '-WhatIf automatically creates a backup before changes',
        ],
        correctAnswer: 1,
        explanation: '-WhatIf is supported by all cmdlets that have [CmdletBinding(SupportsShouldProcess)]. It simulates execution and prints what would change. For bulk operations on AD (disabling 500 accounts, moving 200 computers), always -WhatIf → review output → confirm count matches expectation → remove -WhatIf. This is professional hygiene.',
      },
      {
        id: 'q-08-04',
        question: 'What Windows Security Event ID indicates a user account was locked out?',
        type: 'multiple-choice',
        options: ['Event ID 4624', 'Event ID 4740', 'Event ID 4625', 'Event ID 4776'],
        correctAnswer: 1,
        explanation: 'Event ID 4740 = A user account was locked out. It appears on the DC that processed the lockout (usually the PDC Emulator processes lockouts centrally). Event 4624 = successful logon. Event 4625 = failed logon. Event 4776 = Kerberos/NTLM credential validation. To find lockout source: search PDC Emulator Security log for 4740 events.',
      },
      {
        id: 'q-08-05',
        question: 'What is the most efficient way to query a large AD environment for all users with their group memberships in one call?',
        type: 'multiple-choice',
        options: [
          'Get-ADUser -Filter * | ForEach-Object { Get-ADPrincipalGroupMembership $_ }',
          'Get-ADUser -Filter * -Properties MemberOf',
          'Get-ADGroupMember "Domain Users" -Recursive',
          'Get-ADUser -Filter * | Get-ADGroupMember',
        ],
        correctAnswer: 1,
        explanation: 'Get-ADUser -Filter * -Properties MemberOf retrieves all users with MemberOf attribute in a single LDAP query. Option A makes N+1 queries (one per user) which is extremely slow for large AD environments. MemberOf is not returned by default — you must explicitly request it with -Properties.',
      },
    ],
    interviewQuestions: [
      {
        id: 'iq-08-01',
        question: 'A manager emails you a list of 50 new employees starting Monday. They need AD accounts, email, and home drive folders. How do you handle this programmatically?',
        modelAnswer: 'I\'d build a CSV-driven provisioning script: 1. Validate the CSV (required fields: FirstName, LastName, Department, Title, Manager) with PowerShell data validation. 2. Generate SamAccountName automatically (first initial + last name, handle duplicates). 3. Create AD users with New-ADUser — set OU based on Department, set manager attribute, set password to standard first-time password, force change at logon. 4. Add user to the appropriate AD groups (GG_{Department}_Users). 5. Create the home drive folder with New-Item and set NTFS permissions (owner = user, inherited from parent = disabled). 6. Set the homeDirectory AD attribute to point to the new folder. 7. Log all actions to a CSV with timestamps. 8. Email the manager a summary of all created accounts with their temporary passwords (via Send-MailMessage or Graph mail API). I\'d also run it with -WhatIf first and email the manager a preview for approval before running for real.',
      },
    ],
    xpReward: 500,
    badgeId: 'badge-08',
    position: { x: 200, y: 800 },
  },
  {
    id: 'mod-09',
    title: 'Desired State Configuration & Scheduled Automation',
    shortTitle: 'DSC & Automation',
    track: 'Automation & Scripting',
    trackNumber: 2,
    moduleNumber: 9,
    description: 'PowerShell Desired State Configuration (DSC) for enforcing server configurations declaratively, combined with Windows Task Scheduler, scheduled jobs, and event-driven automation.',
    whyItMatters: 'DSC bridges the gap between PowerShell scripting and infrastructure-as-code. It signals architect-level thinking to interviewers. Task Scheduler automation shows operational maturity.',
    estimatedHours: 10,
    prerequisites: ['mod-07'],
    unlocks: 'Unlocks Patching and Security modules',
    objectives: [
      'Write a DSC configuration to ensure server baseline settings',
      'Use the Local Configuration Manager (LCM) to apply and monitor configurations',
      'Understand DSC Push vs Pull mode',
      'Create Windows Scheduled Tasks with PowerShell (New-ScheduledTask)',
      'Build an event-triggered automation using Event Log subscriptions',
      'Use DSC to enforce: file presence, service state, registry keys, firewall rules',
    ],
    resources: [
      {
        type: 'youtube',
        title: 'PowerShell DSC From Scratch — Pluralsight Preview',
        url: 'https://www.youtube.com/watch?v=cUDhVHOc9fI',
        embedId: 'xqBTwvQRcqA',
        description: 'DSC concepts, writing configurations, applying them with LCM',
      },
      {
        type: 'mslearn',
        title: 'PowerShell Desired State Configuration overview',
        url: 'https://learn.microsoft.com/en-us/powershell/dsc/overview',
        description: 'Official DSC documentation with examples',
      },
      {
        type: 'mslearn',
        title: 'Windows Task Scheduler overview',
        url: 'https://learn.microsoft.com/en-us/windows/win32/taskschd/task-scheduler-start-page',
        description: 'Official Task Scheduler documentation',
      },
      {
        type: 'blog',
        title: 'Getting started with Desired State Configuration — Adam the Automator',
        url: 'https://adamtheautomator.com/powershell-dsc/',
        description: 'Practical DSC tutorial with real configuration examples',
      },
    ],
    labs: [
      {
        id: 'lab-09-01',
        title: 'Write and apply a DSC server baseline configuration',
        estimatedMinutes: 60,
        prerequisites: ['PowerShell 5.1+', 'PSDesiredStateConfiguration module'],
        steps: [
          { step: 1, title: 'Write a DSC configuration', description: 'Create a configuration that enforces: Windows Firewall enabled, Print Spooler disabled, W32Time service running, and a baseline audit registry key.', commands: [`Configuration ServerBaseline {
  param([string[]]$ComputerName = 'localhost')
  Import-DscResource -ModuleName PSDesiredStateConfiguration

  Node $ComputerName {
    Service PrintSpooler {
      Name  = 'Spooler'
      State = 'Stopped'
      StartupType = 'Disabled'
    }
    Service W32Time {
      Name  = 'W32Time'
      State = 'Running'
      StartupType = 'Automatic'
    }
    Registry AuditEnabled {
      Key       = 'HKLM:\\SYSTEM\\CurrentControlSet\\Control\\Lsa'
      ValueName = 'AuditBaseObjects'
      ValueData = '1'
      ValueType = 'Dword'
      Ensure    = 'Present'
    }
  }
}

ServerBaseline -ComputerName 'localhost' -OutputPath "C:\\DSC\\ServerBaseline"`] },
          { step: 2, title: 'Apply the configuration with LCM', description: 'Push the compiled MOF to the local LCM and verify it is applied.', commands: ['Start-DscConfiguration -Path "C:\\DSC\\ServerBaseline" -Wait -Verbose -Force', 'Test-DscConfiguration -Verbose', 'Get-DscConfigurationStatus'] },
        ],
        verificationCommands: [
          'Get-Service Spooler | Select-Object Status, StartType',
          'Get-Service W32Time | Select-Object Status, StartType',
          'Test-DscConfiguration',
        ],
        breakItDrill: 'Manually start the Print Spooler service (`Start-Service Spooler`). Then run `Test-DscConfiguration` — it should report InDesiredState = False. Run `Start-DscConfiguration` again to remediate. This is the self-healing DSC loop.',
      },
    ],
    miniProject: {
      title: 'Server Baseline DSC Configuration',
      description: 'Write a complete DSC configuration for your sunbeam.lab servers that enforces 15+ settings from the CIS benchmark (services, registry, auditing). Parameterize it for different server roles (DC, file server, member server).',
      deliverable: 'Push the DSC configuration to your GitHub admin toolkit under a /DSC folder with a README explaining each enforced setting.',
    },
    quizQuestions: [
      {
        id: 'q-09-01',
        question: 'What is the difference between DSC Push mode and Pull mode?',
        type: 'multiple-choice',
        options: [
          'Push: configs are pushed from a management server to nodes on demand. Pull: nodes periodically check a pull server for new configs.',
          'Push: nodes request configs. Pull: server pushes configs automatically.',
          'They are identical in operation, just different naming conventions.',
          'Pull mode requires Azure Automation; Push works on-prem only.',
        ],
        correctAnswer: 0,
        explanation: 'Push: you run Start-DscConfiguration from a management workstation — configs are deployed immediately. Pull: nodes are configured to check a DSC pull server (web service or SMB share) on a schedule and self-apply any updated configurations. Pull mode scales better for large environments; Push is simpler for small/lab setups.',
      },
      {
        id: 'q-09-02',
        question: 'What file format does DSC compile configurations into before applying them?',
        type: 'multiple-choice',
        options: ['.json', '.mof', '.xml', '.ps1'],
        correctAnswer: 1,
        explanation: 'DSC configurations are compiled into Managed Object Format (.mof) files — the same format used by WMI. The LCM reads these MOF files to apply and check configurations. Each node gets its own <NodeName>.mof file in the output path.',
      },
      {
        id: 'q-09-03',
        question: 'In a Windows Scheduled Task, what trigger fires when a specific Event ID appears in Event Viewer?',
        type: 'multiple-choice',
        options: ['Time-based trigger', 'On an event trigger', 'On workstation lock trigger', 'On idle trigger'],
        correctAnswer: 1,
        explanation: 'Task Scheduler supports "On an event" triggers — you specify the Event Log name, Source, and Event ID. When that event fires, the task runs immediately. This enables event-driven automation: e.g., run a script when Event ID 4740 (account lockout) fires to send an alert.',
      },
    ],
    interviewQuestions: [
      {
        id: 'iq-09-01',
        question: 'How would you ensure that 50 new servers all have the same baseline configuration enforced, without manually configuring each one?',
        modelAnswer: 'I\'d use DSC Pull mode. 1. Write a DSC configuration for each server role (DC, file server, member). 2. Set up a DSC pull server (or use Azure Automation DSC for cloud-hybrid). 3. Configure each server\'s LCM (Local Configuration Manager) to check the pull server every 30 minutes. 4. Compile the MOF files and publish them to the pull server. 5. Servers self-apply and self-remediate. For Day 0 deployment, I\'d bake the LCM configuration into the server build process (answer file or Azure Image Builder). Test-DscConfiguration can run as a daily scheduled task to report drift.',
      },
    ],
    xpReward: 500,
    badgeId: 'badge-09',
    position: { x: 600, y: 800 },
  },
];

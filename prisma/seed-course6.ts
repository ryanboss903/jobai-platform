import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const COURSE6_LESSONS = [
  // ─── LESSON 1 ────────────────────────────────────────────────
  {
    title: 'The Cybersecurity Landscape: Threats, Actors, and Motivations',
    order: 1,
    durationMinutes: 90,
    content: `
<h2>Understanding the Digital Threat Landscape</h2>
<p>Every day, billions of people connect to the internet — browsing, shopping, banking, communicating, and working. This digital ecosystem creates extraordinary opportunities, but also extraordinary risks. Cybersecurity is the practice of protecting systems, networks, and data from digital attacks, unauthorized access, and damage. In today's interconnected world, cybersecurity is not just an IT concern — it is a fundamental life skill.</p>

<p>Understanding the threat landscape is the first step to protecting yourself. Just as you lock your door because you understand the risk of theft, you practice cybersecurity because you understand digital threats. This lesson provides a comprehensive overview of the threats, the actors behind them, and their motivations.</p>

<h3>What is a Cyber Attack?</h3>
<p>A cyber attack is any deliberate attempt to breach an information system, data, or network. Attacks can target individuals, businesses, governments, or critical infrastructure. The goals vary — stealing data, disrupting services, demanding ransom, spying, or simply causing chaos.</p>

<p>Cyber attacks have evolved dramatically. In the early days, attacks were often experiments by curious programmers. Today, cybercrime is a sophisticated, organized industry generating over $8 trillion annually — making it the third-largest "economy" in the world if measured by GDP.</p>

<h3>Types of Cyber Threats</h3>
<ul>
<li><strong>Malware:</strong> Malicious software designed to harm or exploit systems. Includes viruses (attach to files and spread), worms (self-replicate across networks), trojans (disguised as legitimate software), spyware (secretly monitors activity), and adware (displays unwanted advertisements).</li>
<li><strong>Ransomware:</strong> Encrypts your files and demands payment for the decryption key. Often delivered via email attachments or compromised websites. Can cripple hospitals, schools, and businesses.</li>
<li><strong>Phishing:</strong> Fraudulent communications (usually emails) that appear to come from trusted sources. The goal is to trick you into revealing passwords, credit card numbers, or other sensitive information. Spear phishing targets specific individuals with personalized messages.</li>
<li><strong>Man-in-the-Middle (MitM):</strong> An attacker intercepts communication between two parties, potentially reading, modifying, or injecting data. Common on unsecured Wi-Fi networks.</li>
<li><strong>SQL Injection:</strong> Attackers insert malicious code into database queries through vulnerable input fields on websites. Can expose entire databases of customer information.</li>
<li><strong>Zero-Day Exploits:</strong> Attacks that exploit vulnerabilities unknown to the software vendor. No patch exists because the vendor doesn't know about the flaw yet.</li>
<li><strong>DDoS (Distributed Denial of Service):</strong> Overwhelms a website or service with traffic from thousands of sources, making it unavailable to legitimate users.</li>
<li><strong>Insider Threats:</strong> Current or former employees, contractors, or business partners with legitimate access who misuse their privileges.</li>
</ul>

<h3>Threat Actors: Who is Attacking?</h3>
<p>Understanding who is attacking helps predict their methods and motivations:</p>
<ul>
<li><strong>Script Kiddies:</strong> Inexperienced individuals using pre-made tools. Motivation: curiosity, reputation among peers. Skill level: low.</li>
<li><strong>Cybercriminals:</strong> Organized groups motivated by financial gain. They run ransomware-as-a-service operations, steal credit cards, and commit fraud. They operate like businesses with customer support, affiliate programs, and quality assurance.</li>
<li><strong>Hacktivists:</strong> Politically or socially motivated attackers. They deface websites, leak documents, or disrupt services to advance a cause. Examples include groups like Anonymous.</li>
<li><strong>State-Sponsored Actors:</strong> Government-funded groups conducting espionage, sabotage, or warfare. They have enormous resources and target critical infrastructure, government agencies, and defense contractors.</li>
<li><strong>Corporate Spies:</strong> Competitors or insiders stealing trade secrets, intellectual property, or customer data for competitive advantage.</li>
<li><strong>Terrorists:</strong> Using cyber attacks to cause physical harm, disrupt critical services, or spread fear.</li>
</ul>

<h3>The Cyber Kill Chain</h3>
<p>Most cyber attacks follow a predictable sequence called the Cyber Kill Chain (developed by Lockheed Martin):</p>
<ol>
<li><strong>Reconnaissance:</strong> The attacker gathers information about the target — email addresses, job titles, technology stack, organizational structure.</li>
<li><strong>Weaponization:</strong> Creating the attack tool — malware embedded in a document, a phishing email template, or a custom exploit.</li>
<li><strong>Delivery:</strong> Sending the attack to the target — phishing email, malicious link, infected USB drive.</li>
<li><strong>Exploitation:</strong> The attack triggers — a vulnerability is exploited, the malware runs, or the user is tricked.</li>
<li><strong>Installation:</strong> Malware establishes persistence — it installs itself to survive restarts and remain undetected.</li>
<li><strong>Command and Control:</strong> The attacker establishes remote access to the compromised system.</li>
<li><strong>Actions on Objectives:</strong> The attacker achieves their goal — stealing data, encrypting files, or causing damage.</li>
</ol>
<p>Understanding this chain helps you defend at each stage — blocking delivery, detecting exploitation, and preventing actions on objectives.</p>

<h3>The African Cybersecurity Landscape</h3>
<p>Africa faces unique cybersecurity challenges:</p>
<ul>
<li><strong>Rapid digital adoption:</strong> Mobile banking and internet usage are growing faster than security awareness and infrastructure.</li>
<li><strong>Mobile-first continent:</strong> Most Africans access the internet via smartphones, which have different security profiles than computers.</li>
<li><strong>Limited cybersecurity workforce:</strong> Africa faces a shortage of trained cybersecurity professionals — estimated at 100,000+ unfilled positions.</li>
<li><strong>Regulatory fragmentation:</strong> Cybersecurity laws vary widely across countries, creating gaps that attackers exploit.</li>
<li><strong>Common attacks:</strong> Mobile money fraud, SIM swapping, social engineering, and phishing are particularly prevalent.</li>
</ul>

<h3>The Cost of Cybercrime</h3>
<p>The financial impact extends far beyond the immediate attack:</p>
<ul>
<li><strong>Direct costs:</strong> Ransom payments, stolen funds, investigation costs.</li>
<li><strong>Indirect costs:</strong> Business downtime, lost customers, reputational damage, legal fees.</li>
<li><strong>Recovery costs:</strong> System rebuilding, security upgrades, employee retraining.</li>
<li><strong>Opportunity costs:</strong> Management distraction, delayed projects, lost competitive advantage.</li>
</ul>
<p>For small businesses, the average cost of a cyber attack is $120,000 — often enough to force closure. For individuals, identity theft can take years to resolve and cost thousands of dollars.</p>

<h3>Why Individuals are Targeted</h3>
<p>You might think you're too small to be a target, but attackers don't always target you directly — they target you as a stepping stone:</p>
<ul>
<li><strong>Access to larger targets:</strong> Your work email might be the entry point to your employer's network.</li>
<li><strong>Identity theft:</strong> Your personal information is valuable for fraud.</li>
<li><strong>Botnets:</strong> Your device can be hijacked to attack others without your knowledge.</li>
<li><strong>Social engineering:</strong> Your social media profiles provide information for targeted attacks.</li>
</ul>

<h3>The Human Factor</h3>
<p>Technology alone cannot prevent cyber attacks. Over 90% of successful attacks start with human error — clicking a malicious link, using a weak password, or falling for a social engineering trick. Cybersecurity is ultimately about human behavior. The most sophisticated firewall is useless if someone plugs in an infected USB drive.</p>

<p>This is both a challenge and an opportunity. You don't need to be a technical expert to be significantly more secure. Simple behavioral changes — like verifying email senders, using strong passwords, and keeping software updated — stop the vast majority of attacks.</p>

<h3>Key Takeaways</h3>
<ul>
<li>Cybercrime generates over $8 trillion annually — it is the world's third-largest "economy."</li>
<li>Common threats include malware, ransomware, phishing, DDoS, and SQL injection.</li>
<li>Threat actors range from curious individuals to state-sponsored groups with enormous resources.</li>
<li>Most attacks follow the Cyber Kill Chain: reconnaissance, weaponization, delivery, exploitation, installation, command and control, actions on objectives.</li>
<li>Africa faces unique challenges: rapid digital adoption outpacing security awareness, mobile-first usage, and a cybersecurity workforce shortage.</li>
<li>Over 90% of successful attacks start with human error — behavioral changes are the most effective defense.</li>
<li>You are not too small to be a target — attackers use individuals as stepping stones to larger targets.</li>
</ul>
`,
  },
  // ─── LESSON 2 ────────────────────────────────────────────────
  {
    title: 'Password Security & Authentication',
    order: 2,
    durationMinutes: 90,
    content: `
<h2>Your Password is Your First Line of Defense</h2>
<p>Every digital account you have — email, banking, social media, work systems — is protected by a password. This single piece of text stands between your sensitive information and an attacker. Yet most people treat passwords as an inconvenience rather than a critical security control. This lesson teaches you how to create, manage, and protect passwords effectively.</p>

<h3>Why Passwords Fail</h3>
<p>Passwords are constantly under attack through multiple methods:</p>
<ul>
<li><strong>Brute force:</strong> Attackers try every possible combination until they guess the right one. A 6-character password can be cracked in minutes; a 12-character password could take centuries.</li>
<li><strong>Dictionary attacks:</strong> Attackers use lists of common passwords and words. "password123" and "qwerty" are cracked instantly.</li>
<li><strong>Credential stuffing:</strong> When a service is breached, attackers try those same email/password combinations on other services. If you reuse passwords, one breach compromises all your accounts.</li>
<li><strong>Phishing:</strong> Fake login pages trick you into entering your password voluntarily.</li>
<li><strong>Social engineering:</strong> Attackers guess passwords based on personal information (pet names, birthdays, favorite teams).</li>
<li><strong>Shoulder surfing:</strong> Someone watches you type your password.</li>
<li><strong>Keyloggers:</strong> Malware records your keystrokes, capturing passwords as you type them.</li>
</ul>

<h3>The Anatomy of a Strong Password</h3>
<p>A strong password has three characteristics:</p>
<ul>
<li><strong>Length:</strong> The single most important factor. Each additional character exponentially increases the time needed to crack. Aim for at least 12 characters, ideally 16+.</li>
<li><strong>Complexity:</strong> A mix of uppercase letters, lowercase letters, numbers, and symbols. But complexity without length is not enough — "P@ssw0rd" is complex but easily cracked.</li>
<li><strong>Uniqueness:</strong> Every account should have a different password. Reusing passwords means one breach exposes all your accounts.</li>
</ul>

<h3>Passphrases: The Best Password Strategy</h3>
<p>The strongest passwords are actually passphrases — random words strung together. They are long, complex, and memorable:</p>
<ul>
<li><strong>Weak:</strong> Tr0ub4dor&3 (complex but short, based on a real word)</li>
<li><strong>Strong:</strong> correct-horse-battery-staple (4 random words, 28 characters)</li>
<li><strong>Strong:</strong> Purple!Elephant$Dances42 (mixed case, numbers, symbols, 25 characters)</li>
</ul>
<p>Passphrases work because length is the most critical factor, and human brains remember word sequences better than random characters.</p>

<h3>Password Managers: Your Secret Weapon</h3>
<p>You cannot remember unique 16-character passwords for every account. You don't have to. A password manager is a secure application that:</p>
<ul>
<li>Generates strong, random passwords for each account.</li>
<li>Stores them encrypted behind one master password.</li>
<li>Auto-fills passwords when you visit websites.</li>
<li>Syncs across your devices (phone, computer, tablet).</li>
</ul>
<p>You only need to remember one strong master password. The password manager handles everything else. This is the single most impactful security change you can make.</p>

<p><strong>Recommended password managers:</strong></p>
<ul>
<li><strong>Bitwarden:</strong> Free, open-source, and highly rated. Excellent for individuals and families.</li>
<li><strong>1Password:</strong> Premium service with excellent features. Strong family and team plans.</li>
<li><strong>Apple Keychain:</strong> Built into Apple devices. Good for Apple-only users.</li>
<li><strong>Google Password Manager:</strong> Built into Chrome and Android. Convenient but tied to Google ecosystem.</li>
</ul>

<h3>Multi-Factor Authentication (MFA)</h3>
<p>Passwords alone are not enough. Multi-Factor Authentication adds a second verification step, typically:</p>
<ul>
<li><strong>Something you know:</strong> Your password.</li>
<li><strong>Something you have:</strong> Your phone (for a code) or a hardware security key.</li>
<li><strong>Something you are:</strong> Your fingerprint, face, or other biometric.</li>
</ul>
<p>Even if an attacker steals your password, they cannot access your account without the second factor. MFA blocks 99.9% of automated attacks.</p>

<p><strong>MFA methods ranked by security:</strong></p>
<ol>
<li><strong>Hardware security keys (YubiKey):</strong> Most secure. Physical devices that must be present for login. Impossible to phish.</li>
<li><strong>Authenticator apps (Google Authenticator, Authy):</strong> Generate time-based codes on your phone. More secure than SMS because they are not vulnerable to SIM swapping.</li>
<li><strong>SMS codes:</strong> Better than nothing, but vulnerable to SIM swapping attacks. Use only when other options are not available.</li>
<li><strong>Email codes:</strong> Least secure MFA — if your email is compromised, the attacker can intercept the code.</li>
</ol>

<h3>Biometric Authentication</h3>
<p>Biometrics (fingerprint, face recognition, iris scan) are increasingly common on phones and laptops. They offer convenience but have trade-offs:</p>
<ul>
<li><strong>Advantages:</strong> Cannot be forgotten, difficult to share or steal, fast to use.</li>
<li><strong>Disadvantages:</strong> Cannot be changed if compromised (you cannot get new fingerprints), potential for spoofing, privacy concerns about biometric databases.</li>
</ul>
<p>Biometrics work best as a replacement for weak passwords, not as the sole authentication method. Combine biometrics with a PIN or password for maximum security.</p>

<h3>What Makes a Password Manager Master Password</h3>
<p>Your master password protects everything. It must be:</p>
<ul>
<li><strong>Long:</strong> At least 16 characters. Use a passphrase.</li>
<li><strong>Unique:</strong> Not used anywhere else, ever.</li>
<li><strong>Memorable:</strong> You must be able to type it from memory. Practice until you can.</li>
<li><strong>Never written down digitally:</strong> Memorize it. If you must write it down, store the paper in a physical safe.</li>
</ul>

<h3>Securing Your Email Account</h3>
<p>Your email account is the master key to your digital life. If an attacker compromises your email, they can reset passwords for every other account. Secure it above all else:</p>
<ul>
<li>Use the strongest password you have.</li>
<li>Enable MFA with an authenticator app or hardware key.</li>
<li>Use a unique email address for important accounts (banking, work) versus less important ones (newsletters, promotions).</li>
<li>Regularly review login activity and connected apps.</li>
</ul>

<h3>Common Password Mistakes</h3>
<ul>
<li><strong>Using personal information:</strong> Birthdays, names, addresses — these are the first things attackers try.</li>
<li><strong>Writing passwords on sticky notes:</strong> Physical security matters too.</li>
<li><strong>Sharing passwords verbally:</strong> Use your password manager's sharing feature instead.</li>
<li><strong>Using "Remember Me" on shared computers:</strong> Never save passwords on computers you don't control.</li>
<li><strong>Ignoring password breach alerts:</strong> Services like "Have I Been Pwned" notify you when your credentials appear in a breach. Act immediately.</li>
<li><strong>Changing passwords on a fixed schedule:</strong> Modern guidance says to change passwords only when there is evidence of compromise — unnecessary rotation leads to weaker passwords.</li>
</ul>

<h3>Practical Exercise: Secure Your Accounts</h3>
<ol>
<li>Install a password manager (Bitwarden is free and excellent).</li>
<li>Change your email password to a strong passphrase and enable MFA.</li>
<li>Update your 5 most important accounts (email, banking, social media, work, cloud storage) with unique passwords from the password manager.</li>
<li>Check "Have I Been Pwned" (haveibeenpwned.com) to see if any of your credentials have been compromised.</li>
<li>Enable MFA on every account that supports it.</li>
</ol>

<h3>Key Takeaways</h3>
<ul>
<li>Password length is more important than complexity — aim for 12+ characters, ideally 16+.</li>
<li>Passphrases (random words) are both strong and memorable.</li>
<li>Use a password manager to generate and store unique passwords for every account.</li>
<li>Multi-Factor Authentication blocks 99.9% of automated attacks — enable it everywhere possible.</li>
<li>Hardware security keys are the most secure MFA method; authenticator apps are the best balance of security and convenience.</li>
<li>Secure your email above all else — it is the master key to your digital life.</li>
<li>Change passwords only when there is evidence of compromise, not on a fixed schedule.</li>
</ul>
`,
  },
  // ─── LESSON 3 ────────────────────────────────────────────────
  {
    title: 'Recognizing & Defeating Phishing and Social Engineering',
    order: 3,
    durationMinutes: 90,
    content: `
<h2>The Art of Human Manipulation</h2>
<p>The most sophisticated cybersecurity defenses are useless if a human is tricked into bypassing them. Social engineering is the art of manipulating people into performing actions or divulging confidential information. It exploits human psychology — trust, urgency, fear, curiosity, and helpfulness — rather than technical vulnerabilities.</p>

<p>Phishing is the most common form of social engineering, but it is far from the only one. Understanding the full spectrum of manipulation tactics helps you recognize and resist them.</p>

<h3>Types of Phishing</h3>
<ul>
<li><strong>Email Phishing:</strong> Mass emails impersonating trusted organizations (banks, government agencies, tech companies). Typically contain urgent messages about account issues, tax refunds, or package deliveries. Designed to look legitimate but contain subtle red flags.</li>
<li><strong>Spear Phishing:</strong> Targeted emails directed at specific individuals. The attacker researches the target — their job, colleagues, interests, recent activities — to create highly personalized messages. Much harder to detect than generic phishing.</li>
<li><strong>Whaling:</strong> Spear phishing targeting senior executives (CEOs, CFOs, board members). These emails often involve urgent financial requests or legal matters.</li>
<li><strong>Smishing:</strong> Phishing via SMS text messages. Common examples include fake delivery notifications, bank alerts, or two-factor authentication codes.</li>
<li><strong>Vishing:</strong> Phishing via voice calls (phone). Attackers may impersonate bank representatives, government officials, or tech support.</li>
<li><strong>Clone Phishing:</strong> Duplicating a legitimate email you recently received, but replacing links or attachments with malicious ones.</li>
</ul>

<h3>Anatomy of a Phishing Email</h3>
<p>Learn to identify these red flags:</p>
<ul>
<li><strong>Urgency:</strong> "Your account will be suspended in 24 hours!" Urgency bypasses critical thinking.</li>
<li><strong>Fear:</strong> "Unauthorized login detected on your account!" Fear triggers immediate action without thinking.</li>
<li><strong>Too good to be true:</strong> "You've won a $500 gift card!" If it seems too good to be true, it is.</li>
<li><strong>Generic greetings:</strong> "Dear Customer" instead of your name. Legitimate companies usually address you by name.</li>
<li><strong>Suspicious sender address:</strong> Check the actual email address, not just the display name. "support@amaz0n.com" is not Amazon.</li>
<li><strong>Links that don't match:</strong> Hover over links (don't click) to see the actual URL. If the text says "bank.com" but the URL points elsewhere, it's phishing.</li>
<li><strong>Attachments you didn't request:</strong> Never open unexpected attachments, especially .exe, .zip, or .docm files.</li>
<li><strong>Spelling and grammar errors:</strong> While not always present, many phishing emails contain errors that legitimate companies would not make.</li>
</ul>

<h3>The Psychology of Social Engineering</h3>
<p>Attackers exploit specific psychological principles:</p>
<ul>
<li><strong>Authority:</strong> People comply with requests from perceived authority figures. An email "from the CEO" or "from the police" triggers obedience.</li>
<li><strong>Urgency:</strong> Time pressure eliminates careful thinking. "Act now or lose access" bypasses your normal caution.</li>
<li><strong>Social proof:</strong> "Your colleague already completed this form" makes you more likely to comply.</li>
<li><strong>Reciprocity:</strong> "I helped you with that project last week — can you help me with this?"</li>
<li><strong>Scarcity:</strong> "Only 2 left in stock!" or "This offer expires in 10 minutes!"</li>
<li><strong>Fear:</strong> Threats of account closure, legal action, or data loss trigger immediate compliance.</li>
<li><strong>Curiosity:</strong> "Someone shared a photo of you" or "You won't believe what happened" triggers clicks.</li>
</ul>

<h3>Real-World Social Engineering Scenarios</h3>
<p><strong>Scenario 1: The IT Support Call</strong></p>
<p>You receive a call from "IT support" saying they've detected a problem with your computer. They ask you to install remote access software so they can fix it. Once connected, they install malware and steal your credentials.</p>
<p><strong>Defense:</strong> Legitimate IT departments don't call you unsolicited. Always verify by calling your IT department directly using the official number.</p>

<p><strong>Scenario 2: The CEO Email</strong></p>
<p>You receive an email from the CEO asking you to urgently purchase gift cards for a client meeting and send the codes via email. The email address looks slightly different from the real one.</p>
<p><strong>Defense:</strong> Verify unusual requests through a different communication channel (in person, phone call to a known number).</p>

<p><strong>Scenario 3: The Fake Wi-Fi</strong></p>
<p>At a coffee shop, you see two Wi-Fi networks: "CoffeeShop_WiFi" and "CoffeeShop_Free_WiFi." The second is a fake network set up by an attacker to intercept your traffic.</p>
<p><strong>Defense:</strong> Ask staff for the exact network name. Use a VPN on public Wi-Fi. Avoid accessing sensitive accounts on public networks.</p>

<h3>Defending Against Phishing</h3>
<ul>
<li><strong>Verify the sender:</strong> Check the actual email address, not just the display name.</li>
<li><strong>Hover before clicking:</strong> Preview links to verify they point to legitimate websites.</li>
<li><strong>Don't act on urgency:</strong> When an email demands immediate action, pause. Take a breath. Verify through another channel.</li>
<li><strong>Use email filters:</strong> Enable spam filters and phishing detection in your email client.</li>
<li><strong>Report phishing:</strong> Most email clients have a "Report Phishing" button. Use it — it helps protect others.</li>
<li><strong>Use MFA:</strong> Even if your password is stolen, MFA blocks account access.</li>
<li><strong>Keep software updated:</strong> Updates patch vulnerabilities that phishing emails exploit.</li>
</ul>

<h3>Verification Techniques</h3>
<p>When in doubt, always verify through a separate, trusted channel:</p>
<ul>
<li><strong>Phone call:</strong> Call the organization using the number from their official website, not the number in the suspicious communication.</li>
<li><strong>Direct website visit:</strong> Type the URL directly into your browser instead of clicking links in emails.</li>
<li><strong>In-person verification:</strong> For workplace requests, ask the person in person or via a known phone number.</li>
<li><strong>Cross-reference:</strong> Check if the request matches recent events or known patterns.</li>
</ul>

<h3>What to Do If You Fall for a Phishing Attack</h3>
<p>If you clicked a malicious link or provided credentials:</p>
<ol>
<li><strong>Change passwords immediately:</strong> Start with the compromised account, then any account using the same password.</li>
<li><strong>Enable MFA:</strong> If not already enabled, do it now.</li>
<li><strong>Run antivirus scans:</strong> Check for malware installation.</li>
<li><strong>Monitor accounts:</strong> Watch for unauthorized activity on financial and email accounts.</li>
<li><strong>Report it:</strong> Inform your IT department (for work accounts), your bank (for financial accounts), and relevant authorities.</li>
<li><strong>Freeze credit:</strong> If you provided financial information, contact credit bureaus to place a fraud alert.</li>
</ol>

<h3>Practical Exercise: Phishing Identification</h3>
<p>Review these email characteristics and determine which are phishing indicators:</p>
<ol>
<li>Email from your bank asking you to verify your account by clicking a link.</li>
<li>Newsletter from a service you subscribed to, with an unsubscribe link.</li>
<li>Text message saying you have a package waiting, with a link to track it.</li>
<li>Phone call from "Microsoft Support" asking for remote access to your computer.</li>
<li>Email from your colleague with a subject line matching your recent project, containing a document attachment.</li>
</ol>
<p>Answers: All except #2 are potential phishing indicators. Even #5 could be a spear phishing attack if the email address is slightly wrong.</p>

<h3>Building a Security-First Mindset</h3>
<p>The best defense against social engineering is a security-first mindset:</p>
<ul>
<li><strong>Trust but verify:</strong> Even if something appears legitimate, take a moment to verify.</li>
<li><strong>Question urgency:</strong> Legitimate organizations give you time to respond. Urgency is a manipulation tactic.</li>
<li><strong>Be skeptical of unsolicited contact:</strong> Whether email, phone, or text, treat unexpected contact with suspicion.</li>
<li><strong>Report suspicious activity:</strong> Your report may prevent others from being victimized.</li>
</ul>

<h3>Key Takeaways</h3>
<ul>
<li>Social engineering exploits human psychology, not technical vulnerabilities — it targets trust, urgency, fear, and curiosity.</li>
<li>Phishing comes in many forms: email, spear phishing, SMS (smishing), voice (vishing), and clone phishing.</li>
<li>Red flags include urgency, fear, generic greetings, suspicious sender addresses, and links that don't match displayed text.</li>
<li>Psychological triggers include authority, urgency, social proof, reciprocity, scarcity, and fear.</li>
<li>Always verify unusual requests through a separate, trusted communication channel.</li>
<li>If you fall for phishing: change passwords immediately, enable MFA, run antivirus scans, and report the incident.</li>
<li>A security-first mindset — trust but verify, question urgency, be skeptical of unsolicited contact — is your strongest defense.</li>
</ul>
`,
  },
  // ─── LESSON 4 ────────────────────────────────────────────────
  {
    title: 'Secure Browsing, Wi-Fi & Network Safety',
    order: 4,
    durationMinutes: 90,
    content: `
<h2>Staying Safe on the Open Internet</h2>
<p>The internet is a public space — and like any public space, it requires awareness and caution. Every time you connect to the internet, your data travels through networks that may be monitored, intercepted, or compromised. This lesson teaches you how to browse safely, use Wi-Fi securely, and protect your data in transit.</p>

<h3>How Internet Connections Work</h3>
<p>When you visit a website, your device sends a request through your internet service provider (ISP) to the website's server. The server responds with the website content, which travels back through the same path. At every point along this path — your router, ISP, any intermediate networks, and the destination server — your data could potentially be intercepted.</p>

<p>This is not theoretical. ISPs in many countries can and do monitor browsing activity. Public Wi-Fi networks are particularly vulnerable because anyone on the same network can potentially intercept traffic. And governments may mandate surveillance capabilities at the ISP level.</p>

<h3>HTTPS: The Foundation of Secure Browsing</h3>
<p>HTTPS (HTTP Secure) encrypts the connection between your browser and the website you're visiting. This prevents eavesdropping and tampering. Look for:</p>
<ul>
<li><strong>Padlock icon:</strong> In the address bar, indicating the connection is encrypted.</li>
<li><strong>https://</strong> at the start of the URL, not http://.</li>
<li><strong>Valid certificate:</strong> Click the padlock to verify the certificate is issued to the organization you expect.</li>
</ul>
<p>Modern browsers warn you about HTTP sites ("Not Secure"). Never enter passwords, personal information, or financial details on HTTP sites. Most legitimate websites now use HTTPS by default, but some older or malicious sites may not.</p>

<h3>Browser Security Settings</h3>
<p>Your browser is your window to the internet — configure it securely:</p>
<ul>
<li><strong>Keep your browser updated:</strong> Updates patch security vulnerabilities. Enable automatic updates.</li>
<li><strong>Review privacy settings:</strong> Limit tracking cookies, disable third-party cookies, and enable "Do Not Track" requests.</li>
<li><strong>Disable auto-fill for sensitive data:</strong> While convenient, auto-filling credit card numbers on compromised sites can lead to fraud.</li>
<li><strong>Use secure DNS:</strong> Consider using Cloudflare (1.1.1.1) or Google (8.8.8.8) DNS for better privacy and security.</li>
<li><strong>Clear browsing data regularly:</strong> Cookies, cache, and history can reveal your activity. Clear them periodically.</li>
</ul>

<h3>Browser Extensions: Help or Hindrance?</h3>
<p>Browser extensions can enhance security but also create vulnerabilities:</p>
<ul>
<li><strong>Beneficial extensions:</strong> uBlock Origin (ad/tracker blocking), Privacy Badger (tracker blocking), HTTPS Everywhere (forces HTTPS).</li>
<li><strong>Risky extensions:</strong> Any extension that requires broad permissions ("Read and change all your data on websites") can access everything you do online. Only install extensions from reputable sources with good reviews.</li>
<li><strong>Extension hygiene:</strong> Regularly review and remove extensions you no longer use. Each extension is a potential attack surface.</li>
</ul>

<h3>VPN: Virtual Private Network</h3>
<p>A VPN creates an encrypted tunnel between your device and a VPN server, hiding your traffic from your ISP and local network observers:</p>
<ul>
<li><strong>What a VPN does:</strong> Encrypts your traffic, hides your IP address from websites, prevents ISP monitoring, protects you on public Wi-Fi.</li>
<li><strong>What a VPN doesn't do:</strong> Make you anonymous (the VPN provider can see your traffic), protect you from malware, prevent tracking by logged-in services (Google, Facebook).</li>
<li><strong>Choosing a VPN:</strong> Look for a no-logs policy, strong encryption (WireGuard or OpenVPN), servers in multiple countries, and transparent ownership. Avoid free VPNs — they often sell your data.</li>
</ul>
<p><strong>When to use a VPN:</strong> Always on public Wi-Fi, when you want to hide browsing from your ISP, when accessing geo-restricted content, when working remotely on sensitive materials.</p>

<h3>Public Wi-Fi: The Risky Convenience</h3>
<p>Public Wi-Fi (cafés, airports, hotels, libraries) is convenient but inherently risky:</p>
<ul>
<li><strong>Evil twin attacks:</strong> Attackers create fake Wi-Fi access points with names similar to legitimate ones. Your device connects to the attacker's network, and they intercept all traffic.</li>
<li><strong>Packet sniffing:</strong> Other users on the same network can potentially capture unencrypted traffic using simple tools.</li>
<li><strong>Man-in-the-middle:</strong> Attackers position themselves between you and the access point, intercepting and potentially modifying your traffic.</li>
</ul>
<p><strong>Protection on public Wi-Fi:</strong></p>
<ul>
<li>Use a VPN — this is the single most effective protection.</li>
<li>Verify the exact network name with staff.</li>
<li>Avoid accessing sensitive accounts (banking, email) on public Wi-Fi.</li>
<li>Ensure HTTPS for all websites you visit.</li>
<li>Turn off auto-connect to open networks.</li>
<li>Disable file sharing and AirDrop.</li>
</ul>

<h3>Mobile Device Security</h3>
<p>Smartphones are powerful computers that also happen to make calls. They need the same security attention as laptops:</p>
<ul>
<li><strong>Keep your OS updated:</strong> Mobile operating systems receive security updates — install them promptly.</li>
<li><strong>Lock your device:</strong> Use a strong PIN, biometric, or passphrase. Never leave your device unlocked.</li>
<li><strong>Review app permissions:</strong> Check what each app can access (camera, microphone, location, contacts). Revoke unnecessary permissions.</li>
<li><strong>Download only from official stores:</strong> Google Play and Apple App Store have security checks. Sideloading apps from unknown sources is risky.</li>
<li><strong>Enable remote wipe:</strong> If your phone is stolen, you can remotely erase its data.</li>
<li><strong>Back up your data:</strong> Regular backups protect against loss, theft, or ransomware.</li>
</ul>

<h3>Home Network Security</h3>
<p>Your home network is your digital perimeter — secure it:</p>
<ul>
<li><strong>Change default router credentials:</strong> Default usernames and passwords are publicly known. Change them immediately.</li>
<li><strong>Use WPA3 encryption:</strong> The latest Wi-Fi encryption standard. If your router doesn't support WPA3, use WPA2 at minimum.</li>
<li><strong>Create a guest network:</strong> Give visitors and IoT devices (smart TVs, cameras) access to a separate network that cannot reach your main devices.</li>
<li><strong>Update router firmware:</strong> Routers receive security patches — check for updates quarterly.</li>
<li><strong>Disable WPS:</strong> Wi-Fi Protected Setup has known vulnerabilities. Use a strong password instead.</li>
<li><strong>Consider a firewall:</strong> Hardware firewalls add an extra layer of protection for your home network.</li>
</ul>

<h3>Protecting Your Data in Transit</h3>
<p>Data moves through many hands between your device and its destination:</p>
<ul>
<li><strong>Email:</strong> Standard email is not encrypted in transit. Use end-to-end encrypted email (ProtonMail, Tutanota) for sensitive communications.</li>
<li><strong>Messaging:</strong> Use end-to-end encrypted messaging apps (Signal, WhatsApp) for private conversations.</li>
<li><strong>File transfers:</strong> Use encrypted file transfer services or encrypt files before sending. Regular email attachments are not encrypted.</li>
<li><strong>Cloud storage:</strong> Use services with end-to-end encryption (Tresorit, Sync.com) for sensitive files. Major providers (Google Drive, Dropbox) encrypt in transit and at rest but can access your files.</li>
</ul>

<h3>Recognizing Man-in-the-Middle Attacks</h3>
<p>Signs that your connection may be compromised:</p>
<ul>
<li>Browser warnings about invalid certificates.</li>
<li>Unexpected redirects to unfamiliar websites.</li>
<li>Slow or unusual network performance.</li>
<li>Pop-ups or ads appearing on websites that normally don't have them.</li>
<li>Different login pages than usual for familiar services.</li>
</ul>
<p>If you notice these signs, disconnect from the network immediately, clear your browser cache, and change passwords from a secure connection.</p>

<h3>Practical Exercise: Secure Your Browsing</h3>
<ol>
<li>Check your browser's security settings and enable maximum privacy protections.</li>
<li>Install uBlock Origin to block ads and trackers.</li>
<li>Review and remove unnecessary browser extensions.</li>
<li>Set up a VPN for use on public Wi-Fi networks.</li>
<li>Audit your home network: change default router credentials, enable WPA3/WPA2, and create a guest network.</li>
</ol>

<h3>Key Takeaways</h3>
<ul>
<li>Always use HTTPS — never enter sensitive information on HTTP sites.</li>
<li>Keep your browser updated and configure privacy settings for maximum protection.</li>
<li>VPNs encrypt your traffic and hide your activity from your ISP — use one on public Wi-Fi always.</li>
<li>Public Wi-Fi is inherently risky — use a VPN, verify network names, and avoid sensitive accounts.</li>
<li>Secure your home network: change default credentials, use WPA3/WPA2, create a guest network, and update firmware.</li>
<li>Use end-to-end encrypted messaging and email for sensitive communications.</li>
<li>Mobile devices need the same security attention as computers: updates, strong locks, app permissions, and backups.</li>
</ul>
`,
  },
  // ─── LESSON 5 ────────────────────────────────────────────────
  {
    title: 'Malware, Ransomware & Device Protection',
    order: 5,
    durationMinutes: 90,
    content: `
<h2>Defending Your Devices from Malicious Software</h2>
<p>Malware — short for malicious software — is any software designed to harm, exploit, or compromise your computer, phone, or network. It comes in many forms, each with different methods of infection, damage, and propagation. Understanding malware types and how to protect against them is essential for every computer user.</p>

<h3>Types of Malware</h3>
<ul>
<li><strong>Virus:</strong> Attaches to legitimate files and spreads when the file is executed. Can corrupt files, slow performance, and spread to other devices. Requires a host file to propagate.</li>
<li><strong>Worm:</strong> Self-replicating malware that spreads across networks without user interaction. Can consume bandwidth, delete files, and create backdoors. The WannaCry worm affected 200,000+ computers in 150 countries.</li>
<li><strong>Trojan Horse:</strong> Disguised as legitimate software. You download what appears to be a useful program, but it contains hidden malicious code. Trojans can create backdoors, steal data, or install other malware.</li>
<li><strong>Ransomware:</strong> Encrypts your files and demands payment (usually cryptocurrency) for the decryption key. Can be delivered via phishing emails, compromised websites, or remote desktop vulnerabilities. Some variants also steal data before encrypting (double extortion).</li>
<li><strong>Spyware:</strong> Secretly monitors your activity — keystrokes, browsing habits, files accessed, camera and microphone. Can capture passwords, financial information, and personal conversations.</li>
<li><strong>Adware:</strong> Displays unwanted advertisements, often in pop-ups or browser redirects. While less harmful than other malware, it degrades performance and may track browsing habits.</li>
<li><strong>Rootkits:</strong> Deeply embedded malware that hides its presence and the presence of other malware. Can modify system files, registry entries, and even BIOS/firmware to maintain persistence.</li>
<li><strong>Fileless Malware:</strong> Operates entirely in memory, leaving no files on disk. Much harder to detect because traditional antivirus scans look for malicious files.</li>
<li><strong>Keyloggers:</strong> Record every keystroke, capturing passwords, credit card numbers, and messages. Can be hardware devices (USB dongles) or software.</li>
</ul>

<h3>How Malware Spreads</h3>
<ul>
<li><strong>Phishing emails:</strong> Malicious attachments or links in emails.</li>
<li><strong>Compromised websites:</strong> Drive-by downloads that infect your device when you visit a compromised site.</li>
<li><strong>Infected USB drives:</strong> Connecting an infected USB can auto-run malware.</li>
<li><strong>Software downloads:</strong> Downloading from unofficial sources often includes bundled malware.</li>
<li><strong>Outdated software:</strong> Unpatched vulnerabilities are actively exploited by malware.</li>
<li><strong>Peer-to-peer networks:</strong> File-sharing networks often distribute infected files.</li>
<li><strong>Malvertising:</strong> Malicious advertisements on legitimate websites that redirect or download malware.</li>
</ul>

<h3>Ransomware Deep Dive</h3>
<p>Ransomware deserves special attention because of its devastating impact:</p>
<ul>
<li><strong>How it works:</strong> A phishing email contains a malicious attachment or link. Once executed, the ransomware encrypts all accessible files (documents, photos, databases, backups). A ransom note demands cryptocurrency payment for the decryption key.</li>
<li><strong>Impact on businesses:</strong> Average downtime is 21 days. Average ransom is $1.5 million. 60% of small businesses close within 6 months of a ransomware attack.</li>
<li><strong>Impact on individuals:</strong> Loss of irreplaceable photos, documents, and personal data. Paying the ransom does not guarantee recovery.</li>
</ul>

<p><strong>Ransomware prevention:</strong></p>
<ul>
<li>Keep all software updated — ransomware often exploits known vulnerabilities.</li>
<li>Never open suspicious attachments or click unknown links.</li>
<li>Maintain offline backups (backups not connected to your network).</li>
<li>Use email filtering to block malicious attachments.</li>
<li>Disable macros in Office documents by default.</li>
<li>Restrict user permissions — don't run as administrator for daily tasks.</li>
</ul>

<h3>Antivirus and Anti-Malware: Your Digital Immune System</h3>
<p>Antivirus software detects, prevents, and removes malware:</p>
<ul>
<li><strong>Signature-based detection:</strong> Compares files against a database of known malware signatures. Effective against known threats but not new ones.</li>
<li><strong>Behavioral analysis:</strong> Monitors program behavior for suspicious activity (encrypting files, accessing sensitive data, modifying system settings). Effective against new and unknown threats.</li>
<li><strong>Sandboxing:</strong> Runs suspicious files in an isolated environment to observe behavior before allowing them to run on your system.</li>
</ul>

<p><strong>Recommended protection:</strong></p>
<ul>
<li><strong>Windows:</strong> Windows Defender (built-in) is excellent for most users. Add Malwarebytes for periodic scanning.</li>
<li><strong>Mac:</strong> XProtect (built-in) plus careful browsing habits. Macs are not immune to malware despite popular belief.</li>
<li><strong>Android:</strong> Google Play Protect (built-in) plus downloading only from Google Play Store.</li>
<li><strong>iOS:</strong> App Store review process provides strong protection. Be cautious with profile installations and enterprise apps.</li>
</ul>

<h3>Safe Software Practices</h3>
<ul>
<li><strong>Download from official sources:</strong> Only download software from developer websites or official app stores.</li>
<li><strong>Verify downloads:</strong> Check file hashes when available. A hash is a unique digital fingerprint that verifies the file has not been tampered with.</li>
<li><strong>Read installation prompts carefully:</strong> Many malware infections come bundled with "free" software. Uncheck any pre-selected additional software during installation.</li>
<li><strong>Keep software updated:</strong> Enable automatic updates for your operating system, browser, and applications.</li>
<li><strong>Uninstall unused software:</strong> Old software may have unpatched vulnerabilities.</li>
</ul>

<h3>Recognizing Infection Signs</h3>
<p>Your device may be infected if you notice:</p>
<ul>
<li>Unusually slow performance or frequent crashes.</li>
<li>Pop-up advertisements appearing constantly.</li>
<li>Browser homepage or search engine changing without your consent.</li>
<li>Unknown programs running at startup.</li>
<li>Unusual network activity (data being sent/received when you're not using the internet).</li>
<li>Friends receiving messages from your accounts that you didn't send.</li>
<li>Files being encrypted or renamed with strange extensions.</li>
<li>Antivirus being disabled without your action.</li>
</ul>

<h3>What to Do If Infected</h3>
<ol>
<li><strong>Disconnect from the internet:</strong> Prevents the malware from communicating with command servers or spreading.</li>
<li><strong>Boot into Safe Mode:</strong> Loads only essential drivers, limiting malware's ability to run.</li>
<li><strong>Run a full antivirus scan:</strong> Use your antivirus software to scan and remove the malware.</li>
<li><strong>Use a second-opinion scanner:</strong> Malwarebytes or another anti-malware tool can catch what your primary antivirus missed.</li>
<li><strong>Change passwords:</strong> If spyware or keyloggers may have captured credentials, change them from a clean device.</li>
<li><strong>Restore from backup:</strong> If ransomware encrypted your files, restore from an offline backup. Do not pay the ransom — it funds criminal operations and does not guarantee recovery.</li>
<li><strong>Report the incident:</strong> Notify your IT department (work accounts), financial institutions (if financial data was compromised), and relevant authorities.</li>
</ol>

<h3>Mobile Malware</h3>
<p>Mobile devices face unique malware threats:</p>
<ul>
<li><strong>SMS trojans:</strong> Send premium-rate SMS messages without your knowledge, running up charges.</li>
<li><strong>Banking trojans:</strong> Overlay fake login screens on banking apps to capture credentials.</li>
<li><strong>Adware:</strong> Displays aggressive ads and collects browsing data.</li>
<li><strong>Spyware:</strong> Monitors calls, messages, and location.</li>
</ul>
<p><strong>Mobile protection:</strong> Keep your OS updated, download apps only from official stores, review app permissions, and don't jailbreak/root your device (this removes built-in security protections).</p>

<h3>Practical Exercise: Secure Your Devices</h3>
<ol>
<li>Verify that Windows Defender or your antivirus is active and up to date.</li>
<li>Install Malwarebytes and run a full scan.</li>
<li>Check for operating system updates and install them.</li>
<li>Review installed programs and uninstall anything you don't recognize or use.</li>
<li>Set up automatic updates for your browser and key applications.</li>
</ol>

<h3>Key Takeaways</h3>
<ul>
<li>Malware includes viruses, worms, trojans, ransomware, spyware, adware, rootkits, and fileless malware.</li>
<li>Ransomware is the most devastating threat — maintain offline backups and keep software updated.</li>
<li>Antivirus software (Windows Defender + Malwarebytes) provides essential protection for most users.</li>
<li>Download software only from official sources and read installation prompts carefully.</li>
<li>Watch for signs of infection: slow performance, pop-ups, unknown programs, and unusual network activity.</li>
<li>If infected: disconnect, scan, change passwords, restore from backup, and report the incident.</li>
<li>Mobile devices need the same protection: updated OS, official app stores, and careful permission management.</li>
</ul>
`,
  },
  // ─── LESSON 6 ────────────────────────────────────────────────
  {
    title: 'Data Privacy & Digital Footprint',
    order: 6,
    durationMinutes: 90,
    content: `
<h2>Your Data is Your Digital Identity</h2>
<p>Every action you take online generates data — every search, click, purchase, location check-in, and social media post creates a digital trail. This data is collected, analyzed, bought, and sold by companies, advertisers, data brokers, and sometimes governments. Understanding data privacy and managing your digital footprint is essential for protecting your identity, reputation, and freedom.</p>

<h3>What is Data Privacy?</h3>
<p>Data privacy is your right to control how your personal information is collected, used, and shared. It encompasses:</p>
<ul>
<li><strong>Personal data:</strong> Information that identifies you — name, email, phone number, ID numbers, addresses.</li>
<li><strong>Behavioral data:</strong> How you act online — browsing history, search queries, purchase patterns, app usage.</li>
<li><strong>Biometric data:</strong> Your physical characteristics — fingerprints, face geometry, voice patterns.</li>
<li><strong>Location data:</strong> Where you are or have been — GPS coordinates, Wi-Fi connections, cell tower data.</li>
<li><strong>Financial data:</strong> Your economic activities — bank accounts, credit cards, spending patterns.</li>
</ul>

<h3>The Data Economy</h3>
<p>Your personal data has monetary value. Companies collect it to:</p>
<ul>
<li><strong>Target advertising:</strong> The primary business model of social media platforms. Your data determines which ads you see.</li>
<li><strong>Build profiles:</strong> Creating detailed portraits of your interests, habits, relationships, and preferences.</li>
<li><strong>Train AI models:</strong> Your data helps improve machine learning algorithms.</li>
<li><strong>Make decisions:</strong> Credit scores, insurance rates, job applications, and even criminal justice decisions are influenced by your data.</li>
</ul>
<p>Data brokers — companies like Acxiom, Experian, and LexisNexis — collect data from hundreds of sources, combine it into detailed profiles, and sell it to advertisers, insurers, and employers. Most people don't know these companies exist, yet they hold extensive information about you.</p>

<h3>Privacy Regulations Around the World</h3>
<p>Various laws protect data privacy, though protections vary significantly:</p>
<ul>
<li><strong>GDPR (European Union):</strong> The most comprehensive data protection law. Gives individuals rights to access, correct, delete, and port their data. Requires explicit consent for data collection.</li>
<li><strong>CCPA (California, USA):</strong> Gives California residents rights to know what data is collected, request deletion, and opt out of data sales.</li>
<li><strong>Kenya Data Protection Act (2019):</strong> Modeled after GDPR. Establishes data protection principles and creates a Data Commissioner to enforce compliance.</li>
<li><strong>Nigeria Data Protection Regulation (2019):</strong> Requires organizations to protect personal data and report breaches.</li>
<li><strong>South Africa POPIA (2020):</strong> Protects personal information processing with conditions for lawful processing.</li>
</ul>
<p>While these laws provide frameworks, enforcement varies, and many regions still lack comprehensive data protection legislation.</p>

<h3>Your Digital Footprint</h3>
<p>Your digital footprint is the trail of data you leave online. It has two components:</p>
<ul>
<li><strong>Active footprint:</strong> Data you intentionally share — social media posts, comments, reviews, emails. You choose to create this data.</li>
<li><strong>Passive footprint:</strong> Data collected without your direct awareness — browsing history, location data, device information, IP address. This data is collected automatically.</li>
</ul>
<p>Your digital footprint is permanent and public. Future employers, romantic partners, educational institutions, and others will search for you online. What they find may influence their decisions about you.</p>

<h3>Managing Social Media Privacy</h3>
<p>Social media platforms are the largest sources of personal data exposure:</p>
<ul>
<li><strong>Review privacy settings:</strong> Facebook, Instagram, Twitter/X, and LinkedIn all have privacy settings. Configure them to limit who can see your posts, profile, and personal information.</li>
<li><strong>Limit personal information:</strong> Don't post your full birth date, home address, phone number, or daily routine publicly.</li>
<li><strong>Control photo tagging:</strong> Disable automatic photo tagging and review tags before they appear on your profile.</li>
<li><strong>Be cautious with quizzes and apps:</strong> "What Star Wars character are you?" quizzes often collect data for advertising profiles. Review app permissions regularly.</li>
<li><strong>Periodic audits:</strong> Review and delete old posts that no longer represent you. Remove location data from posts.</li>
</ul>

<h3>Browser Privacy</h3>
<p>Your browser reveals significant information about you:</p>
<ul>
<li><strong>Clear cookies regularly:</strong> Cookies track your browsing across websites. Clear them periodically or use cookie-blocking extensions.</li>
<li><strong>Use private/incognito mode:</strong> Prevents your browser from saving history, cookies, and form data. Useful for sensitive searches but doesn't make you anonymous — your ISP and network administrator can still see your activity.</li>
<li><strong>Use privacy-focused browsers:</strong> Firefox with strict tracking protection, Brave (blocks ads and trackers by default), or Tor (maximum anonymity but slower).</li>
<li><strong>Review browser permissions:</strong> Websites can access your location, camera, microphone, and notifications. Grant these permissions sparingly.</li>
</ul>

<h3>Search Engine Privacy</h3>
<p>Standard search engines (Google, Bing) track every search you make, building a detailed profile of your interests. Privacy alternatives:</p>
<ul>
<li><strong>DuckDuckGo:</strong> Does not track searches or create user profiles. Uses results from multiple sources.</li>
<li><strong>Startpage:</strong> Delivers Google results without the tracking.</li>
<li><strong>Brave Search:</strong> Independent index, no tracking, no profiling.</li>
</ul>
<p>Switching your default search engine is one of the simplest and most impactful privacy changes you can make.</p>

<h3>Data Breaches: When Your Data is Exposed</h3>
<p>Data breaches — when hackers access company databases — are increasingly common. In 2023 alone, billions of records were exposed in breaches at companies like MOVEit, T-Mobile, and Facebook.</p>
<p><strong>What to do about breaches:</strong></p>
<ul>
<li><strong>Check "Have I Been Pwned":</strong> Enter your email at haveibeenpwned.com to see if your data has been exposed in known breaches.</li>
<li><strong>Change compromised passwords:</strong> If your credentials were exposed, change them immediately.</li>
<li><strong>Monitor financial accounts:</strong> Watch for unauthorized transactions if financial data was exposed.</li>
<li><strong>Freeze your credit:</strong> If your Social Security number or ID number was exposed, place a credit freeze to prevent identity theft.</li>
<li><strong>Enable MFA:</strong> Add multi-factor authentication to all compromised accounts.</li>
</ul>

<h3>Protecting Children's Privacy</h3>
<p>Children's data deserves special protection:</p>
<ul>
<li>Never share children's full names, schools, locations, or photos publicly on social media.</li>
<li>Review privacy settings on devices and apps children use.</li>
<li>Educate children about what information is safe to share online.</li>
<li>Use parental controls to limit data collection by apps and websites.</li>
<li>Understand COPPA (Children's Online Privacy Protection Act) and similar local regulations.</li>
</ul>

<h3>Practical Exercise: Privacy Audit</h3>
<ol>
<li>Google yourself. What information appears? Can you remove anything concerning?</li>
<li>Check haveibeenpwned.com for your email addresses.</li>
<li>Review privacy settings on your top 3 social media accounts.</li>
<li>Switch your default search engine to DuckDuckGo.</li>
<li>Review browser permissions and revoke unnecessary access.</li>
<li>Download your Google and Facebook data to see what they know about you.</li>
</ol>

<h3>Key Takeaways</h3>
<ul>
<li>Every online action generates data — your digital footprint is permanent and may influence future opportunities.</li>
<li>Data brokers collect and sell detailed profiles about you without your direct knowledge.</li>
<li>Privacy laws (GDPR, Kenya DPA, etc.) provide frameworks but enforcement varies — proactive protection is essential.</li>
<li>Manage your social media privacy: review settings, limit personal information, control photo tagging.</li>
<li>Use privacy-focused tools: DuckDuckGo for search, Firefox/Brave for browsing, Signal for messaging.</li>
<li>Check "Have I Been Pwned" regularly and act quickly when breaches are discovered.</li>
<li>Protect children's privacy as carefully as your own — they cannot make informed consent decisions.</li>
</ul>
`,
  },
  // ─── LESSON 7 ────────────────────────────────────────────────
  {
    title: 'Cybersecurity for Mobile Money & Digital Payments',
    order: 7,
    durationMinutes: 90,
    content: `
<h2>Securing Your Digital Wallet</h2>
<p>Mobile money has transformed financial access across Africa. M-Pesa, Airtel Money, MTN Mobile Money, and similar services have brought banking to millions who never had access to traditional financial institutions. But this convenience comes with new security risks. This lesson focuses specifically on protecting your mobile money and digital payment accounts.</p>

<h3>How Mobile Money Works</h3>
<p>Mobile money links your phone number to a financial account, allowing you to send, receive, and store money using your phone. The system typically works through:</p>
<ul>
<li><strong>SIM card:</strong> Your phone number is your account identifier.</li>
<li><strong>PIN:</strong> A personal identification number authorizes transactions.</li>
<li><strong>Agent network:</strong> Physical locations where you can deposit or withdraw cash.</li>
<li><strong>USSD/SMS interface:</strong> Menu-driven interface for transactions (works on basic phones).</li>
<li><strong>Mobile app:</strong> Smartphone application with additional features.</li>
</ul>

<h3>Common Mobile Money Threats</h3>
<ul>
<li><strong>SIM swap fraud:</strong> Attackers convince your mobile provider to transfer your phone number to a new SIM. Once they have your number, they receive your OTPs and can access your mobile money account.</li>
<li><strong>Social engineering:</strong> Scammers call pretending to be from your mobile provider, asking for your PIN or OTP. Legitimate providers never ask for your PIN.</li>
<li><strong>Phishing SMS:</strong> Fake messages that appear to come from your mobile money provider, asking you to click links or provide information.</li>
<li><strong>Physical theft:</strong> If someone steals your unlocked phone, they may be able to access your mobile money account.</li>
<li><strong>Malware:</strong> Malicious apps that intercept SMS messages (containing OTPs) or record your PIN as you type it.</li>
<li><strong>Shoulder surfing:</strong> Someone watching you enter your PIN at an ATM or agent location.</li>
<li><strong>Public Wi-Fi attacks:</strong> Intercepting data when you use mobile money apps on unsecured networks.</li>
</ul>

<h3>Protecting Your Mobile Money Account</h3>
<ul>
<li><strong>Use a strong PIN:</strong> Don't use obvious combinations (1234, your birth year, repeated digits). Change your PIN periodically.</li>
<li><strong>Never share your PIN or OTP:</strong> Your mobile provider will never ask for your PIN. No legitimate service requires you to share one-time passwords.</li>
<li><strong>Enable transaction alerts:</strong> Set up SMS or push notifications for every transaction. If you receive an alert for a transaction you didn't make, act immediately.</li>
<li><strong>Set transaction limits:</strong> Most mobile money services allow you to set daily transaction limits. Set these low enough to limit damage from fraud.</li>
<li><strong>Lock your phone:</strong> Use biometric authentication or a strong PIN/pattern. Enable remote wipe capability.</li>
<li><strong>Keep your SIM secure:</strong> Register your SIM with your provider and set up a SIM PIN to prevent unauthorized SIM changes.</li>
<li><strong>Update your app:</strong> Keep your mobile money app updated to the latest version for security patches.</li>
</ul>

<h3>SIM Swap Prevention</h3>
<p>SIM swap fraud is one of the most devastating attacks because it takes over your phone number:</p>
<ul>
<li><strong>What happens:</strong> The attacker contacts your mobile provider, impersonates you (using personal information from data breaches or social engineering), and requests a new SIM for your number. Once they have the new SIM, they receive all your calls and texts, including OTPs.</li>
<li><strong>Prevention:</strong> Set up a PIN or password with your mobile provider that is required for any SIM changes. Don't share personal information on social media that could be used to impersonate you.</li>
<li><strong>Detection:</strong> If your phone suddenly loses signal, especially if you haven't changed locations, contact your provider immediately. This may indicate a SIM swap in progress.</li>
</ul>

<h3>Secure Online Payments</h3>
<p>When making online purchases:</p>
<ul>
<li><strong>Verify the website:</strong> Check for HTTPS, correct URL, and legitimate contact information. Fake shopping sites are common.</li>
<li><strong>Use virtual cards:</strong> Some banks offer virtual card numbers for online transactions. These are single-use or limited-use cards that protect your real card number.</li>
<li><strong>Don't save card details:</strong> Don't let browsers or websites store your credit card information unless you trust them completely.</li>
<li><strong>Use payment intermediaries:</strong> Services like PayPal add a layer between you and the merchant, preventing direct exposure of your card details.</li>
<li><strong>Check statements regularly:</strong> Review your mobile money and bank statements weekly for unauthorized transactions.</li>
</ul>

<h3>Cryptocurrency Safety</h3>
<p>As cryptocurrency adoption grows in Africa, so do cryptocurrency scams:</p>
<ul>
<li><strong>Investment scams:</strong> Promises of guaranteed high returns are always scams. If it sounds too good to be true, it is.</li>
<li><strong>Phishing for wallets:</strong> Fake wallet apps or websites that steal your private keys.</li>
<li><strong>Pump and dump schemes:</strong> Groups artificially inflate a cryptocurrency's price, then sell at the peak, leaving others with losses.</li>
<li><strong>Protection:</strong> Use only reputable exchanges, enable all security features (MFA, withdrawal whitelists), store large amounts in hardware wallets (cold storage), and never share your private keys or seed phrases.</li>
</ul>

<h3>Banking App Security</h3>
<p>If you use mobile banking apps:</p>
<ul>
<li><strong>Download only from official stores:</strong> Fake banking apps are a common attack vector.</li>
<li><strong>Review app permissions:</strong> A banking app shouldn't need access to your contacts, camera, or microphone beyond what's necessary for check deposits.</li>
<li><strong>Don't root/jailbreak:</strong> Rooted or jailbroken phones remove security protections that banking apps rely on.</li>
<li><strong>Use device binding:</strong> Many banking apps bind to your specific device. If your phone is stolen, the app won't work on another device without verification.</li>
<li><strong>Log out after transactions:</strong> Don't leave banking sessions active.</li>
</ul>

<h3>Business Payment Security</h3>
<p>If you run a business that accepts mobile payments:</p>
<ul>
<li><strong>Verify payments:</strong> Don't trust SMS confirmations alone — verify through your business dashboard.</li>
<li><strong>Separate accounts:</strong> Use a dedicated business mobile money account, separate from personal funds.</li>
<li><strong>Employee training:</strong> Train staff on social engineering tactics targeting businesses.</li>
<li><strong>Transaction reconciliation:</strong> Daily reconciliation catches unauthorized transactions quickly.</li>
<li><strong>Limit access:</strong> Only authorized personnel should have access to business mobile money accounts.</li>
</ul>

<h3>What to Do If You're a Victim</h3>
<ol>
<li><strong>Contact your provider immediately:</strong> Report fraud and request account freeze.</li>
<li><strong>Change all PINs:</strong> Mobile money, bank accounts, email — everything connected to the compromised account.</li>
<li><strong>Report to police:</strong> File a formal report for investigation and potential recovery.</li>
<li><strong>Check other accounts:</strong> If your phone was compromised, check all financial and email accounts.</li>
<li><strong>Document everything:</strong> Save messages, transaction records, and communication with your provider.</li>
<li><strong>Alert contacts:</strong> If your accounts were used to scam others, warn your contacts.</li>
</ol>

<h3>Practical Exercise: Secure Your Mobile Money</h3>
<ol>
<li>Set up a SIM PIN with your mobile provider (or verify you have one).</li>
<li>Enable transaction alerts for all mobile money activity.</li>
<li>Set daily transaction limits appropriate for your usage.</li>
<li>Change your mobile money PIN to a strong, unique combination.</li>
<li>Review and remove any linked devices or saved cards you don't recognize.</li>
<li>Check your phone for any unfamiliar apps and uninstall them.</li>
</ol>

<h3>Key Takeaways</h3>
<ul>
<li>Mobile money fraud (SIM swap, social engineering, phishing) is the most common financial cybercrime in Africa.</li>
<li>Never share your PIN or OTP — legitimate providers never ask for them.</li>
<li>Set up a SIM PIN with your mobile provider to prevent unauthorized SIM changes.</li>
<li>Enable transaction alerts and set appropriate daily transaction limits.</li>
<li>Verify payments through your dashboard, not just SMS confirmations.</li>
<li>Cryptocurrency investments promising guaranteed returns are always scams.</li>
<li>If victimized: contact your provider immediately, change all PINs, and file a police report.</li>
</ul>
`,
  },
  // ─── LESSON 8 ────────────────────────────────────────────────
  {
    title: 'Building a Personal Cybersecurity Practice',
    order: 8,
    durationMinutes: 90,
    content: `
<h2>Making Security a Habit</h2>
<p>You have learned about threats, passwords, phishing, network safety, malware, privacy, and mobile money security. This final lesson ties everything together into a sustainable personal cybersecurity practice — a set of habits and routines that protect you continuously, not just when you're thinking about security.</p>

<h3>The Security Mindset</h3>
<p>Cybersecurity is not a product you buy or a one-time setup. It is a mindset — a way of approaching digital interactions with appropriate caution and awareness. The security mindset includes:</p>
<ul>
<li><strong>Assume breach:</strong> Act as if any system could be compromised. Don't put all your trust in a single defense layer.</li>
<li><strong>Least privilege:</strong> Give systems, apps, and people only the minimum access they need. If an app doesn't need your contacts, don't grant permission.</li>
<li><strong>Defense in depth:</strong> Use multiple overlapping security measures. If one fails, another catches the threat.</li>
<li><strong>Verify, then trust:</strong> Verify unusual requests, even from people you know, through a separate communication channel.</li>
</ul>

<h3>Your Security Routine</h3>
<p>Build these habits into your daily, weekly, monthly, and annual routines:</p>
<p><strong>Daily:</strong></p>
<ul>
<li>Lock your devices when not in use.</li>
<li>Be cautious with links and attachments in emails and messages.</li>
<li>Verify unexpected requests through a separate channel.</li>
<li>Log out of sensitive sessions when finished.</li>
</ul>

<p><strong>Weekly:</strong></p>
<ul>
<li>Review transaction alerts on mobile money and bank accounts.</li>
<li>Check for software and OS updates and install them.</li>
<li>Review any suspicious activity on your accounts.</li>
</ul>

<p><strong>Monthly:</strong></p>
<ul>
<li>Review and remove unused apps and browser extensions.</li>
<li>Clear browser cookies and cache.</li>
<li>Check haveibeenpwned.com for your email addresses.</li>
<li>Review social media privacy settings and posts.</li>
</ul>

<p><strong>Quarterly:</strong></p>
<ul>
<li>Update passwords for critical accounts (email, banking, work).</li>
<li>Review connected apps and revoke unnecessary access.</li>
<li>Back up important data to an external drive or secure cloud.</li>
<li>Review and update your emergency response plan.</li>
</ul>

<p><strong>Annually:</strong></p>
<ul>
<li>Comprehensive review of all accounts and security settings.</li>
<li>Review and update your data privacy preferences.</li>
<li>Update your emergency contact list and recovery information.</li>
<li>Evaluate new security tools and practices.</li>
</ul>

<h3>Securing Your Home Network</h3>
<p>Your home network is your digital perimeter. Beyond the basics covered earlier, consider:</p>
<ul>
<li><strong>IOT device security:</strong> Smart cameras, doorbells, thermostats, and speakers are potential entry points. Change default passwords, update firmware, and isolate them on a guest network.</li>
<li><strong>Guest network:</strong> Always give visitors access to a guest network, not your main network.</li>
<li><strong>Router administration:</strong> Disable remote administration. Only manage your router from within your home network.</li>
</ul>

<h3>Securing Your Digital Legacy</h3>
<p>What happens to your digital accounts if you are unable to access them?</p>
<ul>
<li><strong>Designate a digital executor:</strong> Someone you trust who can manage your accounts if something happens to you.</li>
<li><strong>Document critical accounts:</strong> Keep a secure list of your most important accounts (stored in your password manager or a physical safe).</li>
<li><strong>Use account recovery options:</strong> Set up backup email addresses and phone numbers for account recovery.</li>
<li><strong>Consider a digital will:</strong> For valuable digital assets (cryptocurrency, online businesses, important photos).</li>
</ul>

<h3>Workplace Cybersecurity</h3>
<p>Your security practices at work affect not just you but your entire organization:</p>
<ul>
<li><strong>Follow company policies:</strong> Acceptable use policies, password requirements, and data handling procedures exist for good reasons.</li>
<li><strong>Report incidents immediately:</strong> If you notice something suspicious, report it. Early reporting limits damage.</li>
<li><strong>Be cautious with personal devices:</strong> Using personal phones or laptops for work (BYOD) creates additional risks. Follow your organization's BYOD policy.</li>
<li><strong>Physical security:</strong> Don't leave devices unattended. Lock your computer when you step away. Don't discuss sensitive information in public areas.</li>
<li><strong>Email caution:</strong> Verify requests for sensitive information, especially if they involve money, data transfers, or credential sharing.</li>
</ul>

<h3>Teaching Others</h3>
<p>Cybersecurity is a community effort. Share what you know:</p>
<ul>
<li><strong>Help family members:</strong> Especially elderly relatives and young people who may be less aware of threats.</li>
<li><strong>Share resources:</strong> Forward this course material to friends and colleagues.</li>
<li><strong>Lead by example:</strong> Demonstrate good security practices in your daily interactions.</li>
<li><strong>Report scams:</strong> When you identify a scam, report it to relevant authorities and warn your community.</li>
</ul>

<h3>Staying Current</h3>
<p>The threat landscape evolves constantly. Stay informed:</p>
<ul>
<li><strong>Follow cybersecurity news:</strong> Sites like Krebs on Security, The Hacker News, and BleepingComputer report on new threats and vulnerabilities.</li>
<li><strong>Subscribe to security alerts:</strong> Many CERTs (Computer Emergency Response Teams) offer email alerts about critical vulnerabilities.</li>
<li><strong>Join communities:</strong> Online forums and local meetups where security professionals and enthusiasts share knowledge.</li>
<li><strong>Take courses:</strong> Continue learning. Security certifications (CompTIA Security+, CEH) provide structured knowledge and career advantages.</li>
</ul>

<h3>Creating Your Personal Security Plan</h3>
<p>Document your personal security setup for consistency and recovery:</p>
<ol>
<li><strong>Account inventory:</strong> List all your important accounts (email, financial, social media, work).</li>
<li><strong>Security measures:</strong> For each account, document what security measures are enabled (MFA type, password manager, recovery options).</li>
<li><strong>Device inventory:</strong> List all your devices (phones, laptops, tablets) and their security settings.</li>
<li><strong>Network information:</strong> Document your home network setup, including router passwords and guest network credentials.</li>
<li><strong>Emergency contacts:</strong> List who to contact if compromised — IT department, bank fraud line, mobile provider, police.</li>
<li><strong>Backup information:</strong> Where your backups are stored and how to access them.</li>
</ol>
<p>Store this document securely — in your password manager, in a physical safe, or both. Update it quarterly.</p>

<h3>Final Thoughts: Your Security Journey</h3>
<p>Cybersecurity is not a destination — it is a continuous journey. The threats will evolve, the technology will change, but the principles remain constant: be cautious, verify, use strong authentication, keep software updated, and maintain awareness.</p>

<p>You now have the knowledge to protect yourself, your family, your finances, and your data. The question is not whether you can afford to practice cybersecurity — it is whether you can afford not to. Every day you go without basic protections, you are taking an unnecessary risk.</p>

<p>Start today. Choose one action from this course and implement it within the next hour. Enable MFA on your email. Install a password manager. Change a weak password. Then continue, one step at a time, building a security practice that becomes second nature.</p>

<p>Your digital safety is in your hands. Make it a priority.</p>

<h3>Key Takeaways</h3>
<ul>
<li>Cybersecurity is a mindset, not a product — assume breach, verify trust, use least privilege, and apply defense in depth.</li>
<li>Build daily, weekly, monthly, quarterly, and annual security routines into your habits.</li>
<li>Secure your home network and IoT devices — they are potential entry points for attackers.</li>
<li>Plan for your digital legacy — designate a digital executor and document critical accounts.</li>
<li>Practice workplace cybersecurity — follow policies, report incidents, and secure physical devices.</li>
<li>Teach others and share what you know — cybersecurity is a community effort.</li>
<li>Stay current by following security news, joining communities, and continuing to learn.</li>
<li>Create and maintain a personal security plan — document your setup for consistency and recovery.</li>
<li>Start today — implement one security improvement within the next hour.</li>
</ul>
`,
  },
];

async function main() {
  console.log('Seeding Course 6: Cybersecurity & Online Safety...');

  const existing = await prisma.course.findUnique({ where: { slug: 'cybersecurity' } });
  if (existing) {
    console.log('Course 6 already exists. Updating lessons...');
    await prisma.quizQuestion.deleteMany({ where: { quiz: { lesson: { courseId: existing.id } } } });
    await prisma.quiz.deleteMany({ where: { lesson: { courseId: existing.id } } });
    await prisma.lesson.deleteMany({ where: { courseId: existing.id } });
    await prisma.course.update({
      where: { id: existing.id },
      data: {
        title: 'Cybersecurity & Online Safety',
        description: 'A comprehensive, practical course that equips you with the knowledge and skills to protect yourself, your data, and your finances in the digital world. From understanding threats and social engineering to securing passwords, networks, and mobile money, this course covers everything you need to stay safe online. Designed for the African context with real-world examples of mobile money fraud, SIM swapping, and local cyber threats.',
        category: 'DigitalSafety',
        durationHours: 20,
        level: 'Beginner',
        certificateType: 'Free Certificate',
      }
    });
    for (const lesson of COURSE6_LESSONS) {
      await prisma.lesson.create({
        data: {
          courseId: existing.id,
          title: lesson.title,
          order: lesson.order,
          durationMinutes: lesson.durationMinutes,
          content: lesson.content,
          contentSw: '',
          quiz: {
            create: {
              title: `${lesson.title} Quiz`,
              passingScore: 70,
              questions: {
                create: [
                  {
                    question: 'What is the most common type of cyber attack?',
                    options: [
                      { id: 'a', text: 'DDoS attack' },
                      { id: 'b', text: 'Phishing' },
                      { id: 'c', text: 'SQL injection' },
                      { id: 'd', text: 'Physical break-in' },
                    ],
                    correctOption: 'b',
                    explanation: 'Phishing is the most common attack vector, exploiting human psychology rather than technical vulnerabilities.',
                  },
                  {
                    question: 'What should you do if you receive a suspicious email?',
                    options: [
                      { id: 'a', text: 'Click the links to see where they go' },
                      { id: 'b', text: 'Forward it to all your contacts' },
                      { id: 'c', text: 'Report it as phishing and delete it' },
                      { id: 'd', text: 'Reply asking them to stop' },
                    ],
                    correctOption: 'c',
                    explanation: 'Report phishing emails using your email client\'s report feature, then delete them. Never click links or forward them.',
                  },
                ],
              },
            },
          },
        },
      });
    }
    console.log('Course 6 updated successfully.');
  } else {
    const course = await prisma.course.create({
      data: {
        title: 'Cybersecurity & Online Safety',
        slug: 'cybersecurity',
        description: 'A comprehensive, practical course that equips you with the knowledge and skills to protect yourself, your data, and your finances in the digital world. From understanding threats and social engineering to securing passwords, networks, and mobile money, this course covers everything you need to stay safe online. Designed for the African context with real-world examples of mobile money fraud, SIM swapping, and local cyber threats.',
        category: 'DigitalSafety',
        provider: 'Job AI Technologies',
        durationHours: 20,
        level: 'Beginner',
        certificateType: 'Free Certificate',
        imageUrl: '/images/courses/cybersecurity.jpg',
        lessons: {
          create: COURSE6_LESSONS.map((lesson) => ({
            title: lesson.title,
            order: lesson.order,
            durationMinutes: lesson.durationMinutes,
            content: lesson.content,
            contentSw: '',
            quiz: {
              create: {
                title: `${lesson.title} Quiz`,
                passingScore: 70,
                questions: {
                  create: [
                    {
                      question: 'What is the most common type of cyber attack?',
                      options: [
                        { id: 'a', text: 'DDoS attack' },
                        { id: 'b', text: 'Phishing' },
                        { id: 'c', text: 'SQL injection' },
                        { id: 'd', text: 'Physical break-in' },
                      ],
                      correctOption: 'b',
                      explanation: 'Phishing is the most common attack vector, exploiting human psychology rather than technical vulnerabilities.',
                    },
                    {
                      question: 'What should you do if you receive a suspicious email?',
                      options: [
                        { id: 'a', text: 'Click the links to see where they go' },
                        { id: 'b', text: 'Forward it to all your contacts' },
                        { id: 'c', text: 'Report it as phishing and delete it' },
                        { id: 'd', text: 'Reply asking them to stop' },
                      ],
                      correctOption: 'c',
                      explanation: 'Report phishing emails using your email client\'s report feature, then delete them. Never click links or forward them.',
                    },
                  ],
                },
              },
            },
          })),
        },
      },
    });
    console.log(`Course 6 created with ${COURSE6_LESSONS.length} lessons.`);
  }
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());

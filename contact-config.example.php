<?php
// Copy this file to public/contact-config.php (or create it on Hostinger in
// public_html/contact-config.php) and fill in your mailbox details.
// It's private: .htaccess blocks it from the web and .gitignore keeps it out of Git.
return [
    // The Hostinger mailbox the form sends FROM (create it in hPanel → Emails).
    'smtp_user' => 'contact@yourdomain.com',
    'smtp_pass' => 'your-mailbox-password',

    // Where messages are delivered.
    'to_email'  => 'Amir2mohammed12@gmail.com',

    // Hostinger defaults; you shouldn't need to change these.
    'smtp_host' => 'smtp.hostinger.com',
    'smtp_port' => 465,
];

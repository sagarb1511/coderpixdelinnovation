# EmailJS Setup Guide - NextGenCoders Contact Form

## 📧 Automatic Email Configuration

Your contact form is now configured to send emails automatically to **nextgencoders75@gmail.com** when users submit the form.

## 🚀 Setup Steps (FREE - Takes 5 minutes)

### Step 1: Create EmailJS Account
1. Go to [https://www.emailjs.com/](https://www.emailjs.com/)
2. Click **"Sign Up"** (it's FREE - no credit card required)
3. Sign up with your email or Google account

### Step 2: Add Email Service
1. After login, go to **"Email Services"** tab
2. Click **"Add New Service"**
3. Select **"Gmail"** 
4. Click **"Connect Account"** and login with **nextgencoders75@gmail.com**
5. Copy your **Service ID** (e.g., `service_abc1234`)

### Step 3: Create Email Template
1. Go to **"Email Templates"** tab
2. Click **"Create New Template"**
3. Use this template content:

**Subject:**
```
New Contact Form - {{from_name}}
```

**Content (Body):**
```
New message from NextGenCoders website:

Name: {{from_name}}
Email: {{from_email}}
Mobile: {{mobile}}
Date: {{date}}

Message:
{{message}}

---
This email was sent from the NextGenCoders contact form.
```

4. Click **"Save"** and copy your **Template ID** (e.g., `template_xyz5678`)

### Step 4: Get Your Public Key
1. Go to **"Account"** → **"General"** tab
2. Find your **Public Key** (e.g., `Xy9AbCdEfGhIjKlMn`)
3. Copy it

### Step 5: Update Your Code
Open `src/Components/Pages/Home.js` and replace these values (around line 128-141):

```javascript
window.emailjs.init('YOUR_PUBLIC_KEY'); // Replace with your actual Public Key

await window.emailjs.send(
  'YOUR_SERVICE_ID',  // Replace with your Service ID
  'YOUR_TEMPLATE_ID', // Replace with your Template ID
  templateParams
);
```

**Example (with actual values):**
```javascript
window.emailjs.init('Xy9AbCdEfGhIjKlMn'); 

await window.emailjs.send(
  'service_abc1234',
  'template_xyz5678',
  templateParams
);
```

## ✅ Testing

1. Save your changes
2. Restart your development server (`npm start`)
3. Fill out the contact form on your website
4. Click "Send Message"
5. Check **nextgencoders75@gmail.com** inbox - you should receive the email!

## 📝 Important Notes

- **Free Tier Limit:** 200 emails per month (enough for most small businesses)
- **No Backend Required:** Works directly from your React app
- **Spam Protection:** EmailJS has built-in spam protection
- **Email Delivery:** Usually instant (within seconds)

## 🔒 Security

Your EmailJS keys are safe to use in frontend code because:
- They only allow sending emails (not reading)
- Rate limited by EmailJS
- Can be restricted to specific domains in EmailJS dashboard

## 🆘 Need Help?

If you get stuck:
1. Check EmailJS documentation: https://www.emailjs.com/docs/
2. Verify all IDs are copied correctly (no extra spaces)
3. Make sure you're logged into the correct Gmail account

## 🎉 That's It!

Once configured, your contact form will automatically send all submissions to your email without opening the user's email client!

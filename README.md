# sipto.co — Website

A modern, sleek landing page for the Sipto crypto buy/sell platform.

## Files

```
sipto.co/
├── index.html     ← Main page
├── style.css      ← All styles
├── app.js         ← Interactivity (ticker, charts, animations)
├── logo.svg       ← Logo placeholder (replace with your own)
├── favicon.svg    ← Browser tab icon
└── README.md
```

---

## 🚀 Deploy to GitHub Pages (free hosting)

1. **Create a GitHub repository**
   - Go to [github.com/new](https://github.com/new)
   - Name it `sipto.co` (or any name you prefer)
   - Set it to **Public**
   - Click **Create repository**

2. **Upload the files**
   - On the repo page, click **Add file → Upload files**
   - Drag and drop all files in this folder
   - Click **Commit changes**

3. **Enable GitHub Pages**
   - Go to **Settings → Pages**
   - Under *Source*, select **Deploy from a branch**
   - Branch: `main`, folder: `/ (root)`
   - Click **Save**
   - Your site will be live at `https://yourusername.github.io/sipto.co` in ~2 minutes

4. **Connect your custom domain (sipto.co)**
   - In GitHub Pages settings, enter `sipto.co` under *Custom domain*
   - At your domain registrar (GoDaddy, Namecheap, etc.), add these DNS records:
     ```
     Type    Name    Value
     A       @       185.199.108.153
     A       @       185.199.109.153
     A       @       185.199.110.153
     A       @       185.199.111.153
     CNAME   www     yourusername.github.io
     ```
   - Check *Enforce HTTPS* once DNS propagates (up to 24 hrs)

---

## ✏️ How to edit content

### Replace the logo
- Replace `logo.svg` with your own SVG or PNG file
- If using PNG, change this line in `index.html`:
  ```html
  <img src="logo.svg" alt="Sipto" class="logo-img" />
  ```
  to:
  ```html
  <img src="your-logo.png" alt="Sipto" class="logo-img" />
  ```

### Update contact details
Open `index.html` and search for the comment:
```html
<!-- CONTACT DETAILS — edit values below -->
```
Edit the email, phone, address, and social links directly below it.

### Change social media links
In the footer section of `index.html`, look for:
```html
<a href="https://twitter.com/sipto_co" ...>
<a href="https://t.me/sipto_co" ...>
<a href="https://linkedin.com/company/sipto" ...>
```
Replace the `href` values with your real URLs.

### Change the hero tagline or copy
All text is in `index.html`. Find and edit the relevant `<h1>`, `<p>`, or heading tags.

### Change colours
All colours are CSS variables at the top of `style.css`:
```css
--violet:  #7B4FFF;   /* primary accent */
--cyan:    #00E5FF;   /* secondary accent */
--navy:    #060B1A;   /* background */
```

---

## 🔧 Market data

The market prices shown are **simulated demo data** that fluctuate live.  
To show real prices, replace the `MARKETS` array in `app.js` with calls to a crypto API such as:
- [CoinGecko API](https://www.coingecko.com/api/documentation) (free tier available)
- [Binance WebSocket](https://binance-docs.github.io/apidocs/spot/en/#websocket-market-streams)

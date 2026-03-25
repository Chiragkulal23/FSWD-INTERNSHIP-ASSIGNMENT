# Client-Server Architecture

In simple words, **Client-Server Architecture** is like ordering food at a restaurant:
- The **Client** is you (or your web browser, like Chrome). You request something to eat (a webpage).
- The **Server** is the kitchen (a powerful computer somewhere else). It processes your request, prepares the food (the website data), and sends it back to you.

## Steps When Opening a Website
1. **You type a URL:** You enter `www.example.com` into your browser.
2. **DNS Lookup:** Your browser checks a DNS Server to find the specific IP address (the unique computer address) of the website.
3. **Connection:** Your browser connects to the Web Server and asks for a copy of the webpage (HTTP Request).
4. **Processing & Response:** The server processes the request and sends back the HTML, CSS, and images (HTTP Response).
5. **Rendering:** Your browser receives the files and draws the beautiful webpage on your screen!

## Diagram: Opening a Website

```text
  [ Client ]       (1) Ask: Where is example.com?      [ DNS Server ]
 (Browser)   ---------------------------------------> (Phonebook)
      ^      <---------------------------------------       |
      |            (2) Reply: It's at 192.0.2.1             |
      |                                                     |
      |            (3) Connect: Fetch HTML at 192.0.2.1     |
      |---------------------------------------------------- +
      |                                                     v
      |            (4) Send Back: Website HTML Data    [ Web Server ]
      + <--------------------------------------------------   
```

//digital ocean
//horoku
//aws
//azure
//google cloud platform 
//render.com
//netlify
//vercel
//railway.app
//cyclic.sh
//fly.io
//koyeb.com 
//glitch.com
//replit.com
//heroku.com
//aws amplify
//surge.sh
//pages.dev
//cloudflare pages
//neon.tech
//deta.sh
require('dotenv').config()

const express = require('express')
const app = express()
const port = 4000

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.get('/twitter', (req, res) => {
    res.send('Hello Twitter!')
})

app.get('/login', (req, res)=> {
    res.send('you login succesfully')
});

app.get('/signIn', (req, res)=> {
    res.send('you sign in  succesfully')
});

app.get('/youtube', (req, res)=> {
    res.send('<h1>Welcome to youtube chain or code</h1>');
});

app.listen(process.env.port, () => {
  console.log(`Example app listening on port ${port}`)
})


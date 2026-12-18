import{k as X,r as a,u as J,j as e,P as W,d as f,v as D,m as j,n as A,f as K,S as F,B as v,a1 as V,I as P,T as M,X as G,C as Q}from"./index-Cgtb9ih8.js";import{P as E,r as Z,s as ee}from"./attachments-D9fy3586.js";import{K as C}from"./key-round-BONTz8IQ.js";import{Z as te}from"./zap-62lX3QaM.js";import{C as se}from"./copy-C60DYyD5.js";import{T as ae}from"./triangle-alert-1kKTZSu9.js";import{S as ne}from"./send-TRQUTBs3.js";import{P as ie}from"./plus-oYzp4gVa.js";/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const oe=X("Terminal",[["polyline",{points:"4 17 10 11 4 5",key:"akl6gq"}],["line",{x1:"12",x2:"20",y1:"19",y2:"19",key:"q2wloq"}]]);function ye({settings:r}){var R;const[d,O]=a.useState("curl"),[p,k]=a.useState(""),{notify:o,actor:m}=J(),[u,q]=a.useState((R=m==null?void 0:m.email)!=null&&R.includes("@")?m.email:""),[S,L]=a.useState("CMDA Verification: Hello {{first_name}}"),[_,U]=a.useState("<h2>Welcome to CMDA Nigeria</h2><p>Hello {{first_name}}, your verification code is <b>{{code}}</b>.</p>"),[N,Y]=a.useState(`{
  "first_name": "Adaeze",
  "code": "849201"
}`),[c,I]=a.useState([]),[l,b]=a.useState(null),[h,w]=a.useState(!1),[B,g]=a.useState(!1),y=!r||r.delivery.mode==="ses",i=(r==null?void 0:r.delivery.publicUrl)??"https://newsletter.cmdanigeria.org",x={curl:{title:"cURL (Terminal / Bash)",code:`curl -X POST '${i}/api/v1/send' \\
  -H 'Content-Type: application/json' \\
  -H 'X-API-Key: YOUR_TRANSACTIONAL_API_KEY' \\
  -d '{
    "to": "doctor@cmdanigeria.org",
    "subject": "CMDA Portal Notification: Hello {{first_name}}",
    "html": "<h2>Welcome to CMDA Nigeria</h2><p>Hello {{first_name}}, your verification code is <b>{{code}}</b>.</p>",
    "variables": {
      "first_name": "Adaeze",
      "code": "849201"
    },
    "attachments": [
      {
        "filename": "receipt.pdf",
        "contentType": "application/pdf",
        "content": "JVBERi0xLjQK..."
      }
    ],
    "idempotencyKey": "evt_reg_\${RANDOM}"
  }'`},node:{title:"Node.js / TypeScript (Native Fetch or Axios)",code:`// Node.js 18+ / Next.js / NestJS / Express
import crypto from 'node:crypto';

async function sendEmail() {
  const apiKey = process.env.CMDA_DISPATCH_API_KEY || 'YOUR_TRANSACTIONAL_API_KEY';

  const response = await fetch('${i}/api/v1/send', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-API-Key': apiKey,
    },
    body: JSON.stringify({
      to: 'doctor@cmdanigeria.org',
      subject: 'CMDA Portal Notification: Hello {{first_name}}',
      html: '<h2>Welcome to CMDA Nigeria</h2><p>Hello {{first_name}}, your code is <b>{{code}}</b>.</p>',
      variables: {
        first_name: 'Adaeze',
        code: '849201',
      },
      // Optional: up to 5 base64 files, 5 MB total decoded
      // attachments: [{ filename: 'receipt.pdf', contentType: 'application/pdf', content: fs.readFileSync('receipt.pdf').toString('base64') }],
      idempotencyKey: crypto.randomUUID(), // Unique per business event
    }),
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(\`Dispatch failed (\${response.status}): \${errorData.message}\`);
  }

  const result = await response.json();
  console.log('Queued message ID:', result.id); // e.g. "b7e289... status: queued"
  return result;
}

sendEmail().catch(console.error);`},python:{title:"Python (requests / httpx)",code:`# Python 3
import os
import uuid
import requests

API_KEY = os.getenv("CMDA_DISPATCH_API_KEY", "YOUR_TRANSACTIONAL_API_KEY")
ENDPOINT = "${i}/api/v1/send"

payload = {
    "to": "doctor@cmdanigeria.org",
    "subject": "CMDA Portal Notification: Hello {{first_name}}",
    "html": "<h2>Welcome to CMDA Nigeria</h2><p>Hello {{first_name}}, your code is <b>{{code}}</b>.</p>",
    "variables": {
        "first_name": "Adaeze",
        "code": "849201"
    },
    # Optional: up to 5 base64 files, 5 MB total decoded
    # "attachments": [{"filename": "receipt.pdf", "contentType": "application/pdf", "content": base64.b64encode(open("receipt.pdf", "rb").read()).decode()}],
    "idempotencyKey": str(uuid.uuid4())
}

headers = {
    "Content-Type": "application/json",
    "X-API-Key": API_KEY
}

response = requests.post(ENDPOINT, json=payload, headers=headers, timeout=10)

if response.status_code == 200:
    print("Email successfully queued:", response.json())
else:
    print(f"Failed with HTTP {response.status_code}: {response.text}")`},php:{title:"PHP (Vanilla cURL)",code:`<?php
// Pure PHP
$apiKey = getenv('CMDA_DISPATCH_API_KEY') ?: 'YOUR_TRANSACTIONAL_API_KEY';

$payload = [
    'to' => 'doctor@cmdanigeria.org',
    'subject' => 'CMDA Portal Notification: Hello {{first_name}}',
    'html' => '<h2>Welcome to CMDA Nigeria</h2><p>Hello {{first_name}}, your code is <b>{{code}}</b>.</p>',
    'variables' => [
        'first_name' => 'Adaeze',
        'code' => '849201'
    ],
    'idempotencyKey' => bin2hex(random_bytes(16))
];

$ch = curl_init('${i}/api/v1/send');
curl_setopt_array($ch, [
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_POST => true,
    CURLOPT_POSTFIELDS => json_encode($payload),
    CURLOPT_HTTPHEADER => [
        'Content-Type: application/json',
        'X-API-Key: ' . $apiKey
    ],
    CURLOPT_TIMEOUT => 10
]);

$response = curl_exec($ch);
$httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
curl_close($ch);

if ($httpCode === 200) {
    echo "Message queued: " . $response . "\\n";
} else {
    echo "Error ($httpCode): " . $response . "\\n";
}
?>`},laravel:{title:"PHP / Laravel (Http Client)",code:`use Illuminate\\Support\\Facades\\Http;
use Illuminate\\Support\\Str;

$response = Http::withHeaders([
    'X-API-Key' => config('services.cmda_email.key'),
])->post('${i}/api/v1/send', [
    'to' => $user->email,
    'subject' => 'CMDA Portal: Hello {{first_name}}',
    'html' => view('emails.welcome', ['code' => $code])->render(),
    'variables' => [
        'first_name' => $user->first_name,
        'code' => $code,
    ],
    'idempotencyKey' => (string) Str::uuid(),
]);

if ($response->successful()) {
    $messageId = $response->json('id');
    \\Log::info("CMDA Email queued with ID: {$messageId}");
}`},go:{title:"Go (net/http)",code:`package main

import (
	"bytes"
	"encoding/json"
	"fmt"
	"io"
	"net/http"
	"time"
)

func main() {
	payload := map[string]interface{}{
		"to":             "doctor@cmdanigeria.org",
		"subject":        "CMDA Portal Notification: Hello {{first_name}}",
		"html":           "<h2>Welcome</h2><p>Your code is <b>{{code}}</b>.</p>",
		"variables":      map[string]string{"first_name": "Adaeze", "code": "849201"},
		"idempotencyKey": fmt.Sprintf("evt_%d", time.Now().UnixNano()),
	}

	body, _ := json.Marshal(payload)
	req, _ := http.NewRequest("POST", "${i}/api/v1/send", bytes.NewBuffer(body))
	req.Header.Set("Content-Type", "application/json")
	req.Header.Set("X-API-Key", "YOUR_TRANSACTIONAL_API_KEY")

	client := &http.Client{Timeout: 10 * time.Second}
	resp, err := client.Do(req)
	if err != nil {
		panic(err)
	}
	defer resp.Body.Close()

	respBody, _ := io.ReadAll(resp.Body)
	fmt.Printf("HTTP Status %s: %s\\n", resp.Status, string(respBody))
}`},dotnet:{title:"C# / .NET 8 (HttpClient)",code:`using System.Net.Http.Json;

using var client = new HttpClient();
client.DefaultRequestHeaders.Add("X-API-Key", "YOUR_TRANSACTIONAL_API_KEY");

var payload = new {
    to = "doctor@cmdanigeria.org",
    subject = "CMDA Portal Notification: Hello {{first_name}}",
    html = "<h2>Welcome to CMDA Nigeria</h2><p>Hello {{first_name}}, code is <b>{{code}}</b>.</p>",
    variables = new { first_name = "Adaeze", code = "849201" },
    idempotencyKey = Guid.NewGuid().ToString()
};

var response = await client.PostAsJsonAsync("${i}/api/v1/send", payload);
var content = await response.Content.ReadAsStringAsync();

if (response.IsSuccessStatusCode) {
    Console.WriteLine($"Message Queued: {content}");
} else {
    Console.WriteLine($"Error ({response.StatusCode}): {content}");
}`}};async function H(){if(!p){o("Enter an API key to send a test","error");return}g(!1),w(!0),b(null);const t=performance.now();try{let s={};try{s=JSON.parse(N)}catch{throw new Error("Variables must be valid JSON")}const n=await fetch(`${i}/api/v1/send`,{method:"POST",headers:{"Content-Type":"application/json","X-API-Key":p.trim()},body:JSON.stringify({to:u.trim(),subject:S,html:_,variables:s,...c.length?{attachments:ee(c)}:{},idempotencyKey:`sandbox_${Date.now()}_${Math.random().toString(36).slice(2,7)}`})}),$=Math.round(performance.now()-t),T=await n.text();b({status:n.status,body:T,timeMs:$}),n.ok?o(y?"Test email queued":"Test accepted. Dry run: nothing was sent"):o(`The API returned an error (HTTP ${n.status})`,"error")}catch(s){b({status:0,body:s instanceof Error?s.message:"Network error",timeMs:Math.round(performance.now()-t)}),o(s instanceof Error?s.message:"Test failed","error")}finally{w(!1)}}const z=t=>t>=200&&t<300;return e.jsxs("div",{className:"developer-hub",children:[e.jsx(W,{title:"Developer API",description:"Send transactional emails, like receipts and verification codes, from your website or app.",actions:e.jsx(f,{icon:C,onClick:()=>D("settings?tab=keys"),children:"Manage API keys"})}),e.jsxs("div",{className:"metrics-grid four",children:[e.jsx(j,{icon:C,label:"Authentication",value:"X-API-Key",detail:"Sent as a request header"}),e.jsx(j,{icon:te,label:"Rate limit",value:`${A(120)} requests/min`,detail:"Per API key"}),e.jsx(j,{icon:K,label:"Duplicate protection",value:"Idempotency key",detail:"Retries with the same key are sent once"}),e.jsx(j,{icon:E,label:"Attachments",value:"Up to 5 files",detail:"5 MB in total"})]}),e.jsxs("div",{className:"api-reference",children:[e.jsxs("section",{className:"panel pad",children:[e.jsx(F,{title:"Single send endpoint",description:"POST /api/v1/send · Queue one transactional email",action:e.jsx(v,{tone:"success",children:"Production API"})}),e.jsx("p",{children:"Use this endpoint to send order confirmations, member receipts, password resets, welcome notes, or urgent notices from other platforms."}),e.jsx(V,{label:"Code language",value:d,onChange:O,options:[{id:"curl",label:"cURL / Shell"},{id:"node",label:"Node.js / TS"},{id:"python",label:"Python"},{id:"php",label:"PHP"},{id:"laravel",label:"Laravel"},{id:"go",label:"Go"},{id:"dotnet",label:"C# (.NET)"}]}),e.jsxs("div",{className:"code-toolbar",children:[e.jsx("span",{children:x[d].title}),e.jsx(f,{small:!0,icon:se,onClick:async()=>{try{await navigator.clipboard.writeText(x[d].code),o("Snippet copied")}catch{o("Could not copy to clipboard","error")}},children:"Copy snippet"})]}),e.jsx("pre",{className:"api-code",children:x[d].code}),e.jsx("h3",{children:"JSON request body"}),e.jsxs("table",{className:"product-table",children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Field"}),e.jsx("th",{children:"Type"}),e.jsx("th",{children:"Required"}),e.jsx("th",{children:"Description"})]})}),e.jsx("tbody",{children:[["to","string","Yes","A valid recipient email address."],["subject","string","Yes","Subject line. Can contain merge tags such as {{first_name}} or {{invoice_no}}."],["html","string","Yes","HTML message content. Supports inline CSS styling and merge tags."],["variables","object","No","Key-value pairs that replace {{key}} tags in the subject and HTML."],["attachments","array","No","Up to 5 base64-encoded files (5 MB total decoded). Each item: { filename, contentType, content }."],["idempotencyKey","string","Yes","A unique ID for the event (8–100 characters). Retrying with the same key won’t send a second email."]].map(t=>e.jsxs("tr",{children:[e.jsx("td",{children:e.jsx("code",{children:t[0]})}),e.jsx("td",{children:e.jsx("small",{children:t[1]})}),e.jsx("td",{children:e.jsx("b",{children:t[2]})}),e.jsx("td",{children:t[3]})]},t[0]))})]}),e.jsx("h3",{children:"HTTP response codes"}),e.jsxs("table",{className:"product-table",children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"HTTP code"}),e.jsx("th",{children:"Status"}),e.jsx("th",{children:"Explanation"})]})}),e.jsx("tbody",{children:[["200 OK","Success",'The email was queued. Returns {"id": "uuid", "status": "queued"}.'],["400 Bad Request","Validation error","Invalid email address, missing required fields, or the recipient is suppressed."],["401 Unauthorized","Authentication error","The X-API-Key header is missing, malformed, or revoked."],["409 Conflict","Idempotency conflict","This idempotencyKey was already used with a different subject, HTML, variables, or attachments."],["429 Too Many Requests","Rate limited","The key sent more than 120 requests this minute. Retry with exponential backoff."]].map(t=>e.jsxs("tr",{children:[e.jsx("td",{children:e.jsx("code",{children:t[0]})}),e.jsx("td",{children:e.jsx(v,{tone:t[0].startsWith("2")?"success":"danger",children:t[1]})}),e.jsx("td",{children:t[2]})]},t[0]))})]})]}),e.jsxs("aside",{className:"panel pad api-notes",children:[e.jsx(oe,{size:22}),e.jsx("h2",{children:"Try it: send a test"}),e.jsx("p",{children:"Check your API key from the browser without opening a terminal."}),e.jsx(P,{label:"API key",type:"password",placeholder:"Paste your api_... key",value:p,onChange:t=>k(t.target.value),required:!0}),e.jsx(P,{label:"Recipient email",type:"email",value:u,onChange:t=>q(t.target.value),hint:"Defaults to your own address.",required:!0}),e.jsx(P,{label:"Subject line",value:S,onChange:t=>L(t.target.value),required:!0}),e.jsx(M,{label:"HTML content",rows:3,className:"code-input",value:_,onChange:t=>U(t.target.value),required:!0}),e.jsx(M,{label:"Variables (JSON)",rows:3,className:"code-input",value:N,onChange:t=>Y(t.target.value)}),e.jsxs("label",{className:"field",children:[e.jsx("span",{children:"Attachments (optional, up to 5 files / 5 MB)"}),e.jsx("input",{type:"file",multiple:!0,onChange:async t=>{const s=t.currentTarget;try{I(await Z(s.files,c))}catch(n){o(n instanceof Error?n.message:"Could not attach file","error")}finally{s.value=""}}})]}),c.length?e.jsx("div",{className:"row-actions",children:c.map((t,s)=>e.jsxs("span",{className:"contact-tag",children:[e.jsx(E,{size:12})," ",t.filename," (",A(Math.max(1,Math.round(t.sizeBytes/1024)))," KB)",e.jsx("button",{type:"button",className:"iconbtn","aria-label":`Remove ${t.filename}`,onClick:()=>I(n=>n.filter(($,T)=>T!==s)),children:e.jsx(G,{size:12})})]},`${t.filename}-${s}`))}):null,e.jsxs("div",{className:"info-banner",role:"note",children:[y?e.jsx(ae,{size:17}):e.jsx(K,{size:17}),e.jsx("span",{children:r?y?"Live: this sends a real email.":"Dry run: nothing is sent.":"Delivery mode unknown: this may send a real email."})]}),e.jsx(f,{primary:!0,icon:h?void 0:ne,disabled:h||!p||!u.trim(),onClick:()=>y?g(!0):void H(),children:h?"Sending…":"Send test email"}),l?e.jsxs("div",{className:"sandbox-response",children:[e.jsxs("div",{className:"code-toolbar",children:[e.jsx(v,{tone:z(l.status)?"success":"danger",children:l.status?`HTTP ${l.status}`:"Network error"}),e.jsxs("span",{children:[A(l.timeMs)," ms"]})]}),e.jsx("pre",{className:"api-code",children:l.body})]}):null,e.jsx("hr",{}),e.jsx(C,{size:20}),e.jsx("h2",{children:"Need an API key?"}),e.jsx("p",{children:"Create a separate key for each app, such as staging and production, in Settings."}),e.jsx(f,{icon:ie,onClick:()=>D("settings?tab=keys"),children:"Create API key"})]})]}),B?e.jsx(Q,{title:"Send a real test email?",description:`Live sending is on. This sends a real email to ${u.trim()}.`,confirmLabel:"Send test email",busy:h,onClose:()=>g(!1),onConfirm:()=>void H()}):null]})}export{ye as DeveloperPage};

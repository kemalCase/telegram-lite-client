# Telegram Lite Client

A small Telegram web client built with React and TypeScript. It talks to
Telegram directly through MTProto using [GramJS](https://github.com/gram-js/gramjs),
so there's no backend, no proxy, and no third-party API service in between.

I built this as a learning project and decided to open source it. It's not
trying to replace the official clients — it does one thing (text messaging)
and tries to do it cleanly.

## What it does

- Sign in with your phone number and the code Telegram sends you
- Two-factor authentication is supported
- Chat list and message view
- Send and receive text messages
- Session is kept in `localStorage` so you don't have to log in every time
- Turkish UI (the code comments are Turkish too)
- No media, no files, no stickers — text only

## Stack

Nothing exotic here. React 19, Vite 7, TypeScript, Tailwind v3 for styles,
Zustand for state. GramJS handles the Telegram side.

## Getting it running

You'll need your own Telegram API credentials. Telegram doesn't hand these
out automatically — you have to register an app.

1. Go to https://my.telegram.org and log in with your phone number
2. Open "API development tools"
3. Create a new application (any name and short name will do)
4. Copy the `api_id` and `api_hash` it gives you

Then:
git clone git@github.com:elmira-muftz/telegram-lite-client.git
cd telegram-lite-client
npm install
cp .env.example .env.local
Open .env.local and replace the XX placeholders with your values:

env
VITE_TELEGRAM_API_ID=123456
VITE_TELEGRAM_API_HASH=your_hash_here
Start the dev server:

npm run dev
It'll be at http://localhost:5173.

For a production build:
npm run build
npm run preview
How it works
The auth flow is three steps because Telegram's is three steps: phone
number, then the code, then the 2FA password if you have one set. Each
step calls a different method on the GramJS client and the store tracks
which step we're on.

Once you're in, the client connects over MTProto and stays connected.
Messages go out through client.sendMessage(). Incoming messages aren't
wired up yet — that needs an event handler on Api.UpdateNewMessage
which I haven't gotten around to. It's the next thing on the list.

Sessions are stored as a string in localStorage. Logging out clears it.
The .env.local file is gitignored so your API credentials never end up
in the repo.

Project layout
text
src/
├── components/
│ ├── auth/AuthScreen.tsx # phone → code → 2FA
│ ├── chat/
│ │ ├── ChatLayout.tsx # two-panel shell
│ │ ├── ChatList.tsx # left sidebar
│ │ ├── ChatWindow.tsx # right panel
│ │ ├── MessageBubble.tsx
│ │ └── MessageInput.tsx
│ └── modals/NewChatModal.tsx
├── services/telegramClient.ts # GramJS wrapper
├── store/useChatStore.ts # Zustand store
├── types/index.ts
├── utils/phoneFormat.ts
├── App.tsx
└── main.tsx
A few things to know
This is a client-side app. Your API credentials and session token live in
the browser. That's fine for a demo or personal use, but if you're
thinking about deploying this for other people, you'd want a backend that
holds the credentials instead.

Also worth reading Telegram's Terms of Service
before you point this at a real account. Automated clients and unofficial
apps have rules.

License
MIT. Do whatever you want with it.

## Push

git add README.md
git commit -m "docs: rewrite README in English for open source release"
git push origin main

# QR Login App

A small React project with a login / signup flow and a QR code generator.

## What it does

- **Signup** and **Login** forms that send requests to a backend API (`POST /api/signup`, `POST /api/login` on `http://localhost:5000`). The login token is stored in `localStorage`.
- **QR Generator**: pick a file and generate a QR code for its URL (`qrcode.react`).

## Tech

React, axios, qrcode.react (created with Create React App).

## Status

Learning project. The backend API is not included in this repository, and only the app components (`src/App.js`, `src/components/`) and `package.json` are uploaded, so it is not runnable as-is.

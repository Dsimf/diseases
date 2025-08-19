# Firebase Studio

This is a NextJS starter in Firebase Studio.

To get started, take a look at src/app/page.tsx.

## Running the application

To run the application on your local machine, follow these steps:

### 1. Install Dependencies

First, you need to install all the necessary packages defined in `package.json`. Open your terminal and run:

```bash
npm install
```

### 2. Run the Development Server

This command starts the Next.js development server, which handles the web application. By default, it will run on port 9002.

```bash
npm run dev
```

You should see output indicating that the server is running. You can then open your browser to `http://localhost:9002` to see the app.

### 3. Run the Genkit AI Flows

For the AI-powered features to work, you need to run the Genkit flows in a separate terminal window. This command will watch for any changes in your AI flow files and restart automatically.

```bash
npm run genkit:watch
```

Now, both your web application and your AI services are running, and you can test all the features of the app.
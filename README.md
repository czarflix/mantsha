# Campus Placement Dashboard (Local Prototype)

This is a 1-day React prototype of a campus placement portal. It features a Student View for applying to jobs and an Admin View with a live-updating dashboard.

## 🚀 Key Features
* **`localStorage` Persistence:** All submitted applications are saved to your browser's `localStorage`. The data will persist even after you refresh the page.
* **Live Data Flow:** Applications submitted in the Student View *instantly* appear in the Admin View's charts and tables.
* **Resume "Uploads":** Resumes are read by `FileReader`, converted to Base64 (Data URLs), and stored in `localStorage`. The admin can then click a link to view or download the *exact* file the user submitted.
* **Multi-User Simulation:** The "Sign In" page is a dropdown that lets you simulate logging in as different users with different eligibility.
* **Custom "Anti-Indigo" Theme:** This project uses a custom "boxy" theme with a professional green (`brand-primary`) and neutral (`neutral-100` to `900`) color palette defined in `tailwind.config.js`.

## ⚙️ Tech Stack
* **React:** For the UI and state management (including a custom `useLocalStorage` hook).
* **Tailwind CSS:** For all styling (with a custom theme).
* **Recharts:** For the dashboard pie chart.
* **Lucide React:** For clean, neutral icons.

## 📦 Installation & Setup

1.  **Create a new React App:**
    ```bash
    npx create-react-app campus-dashboard
    cd campus-dashboard
    ```

2.  **Install dependencies:**
    Open your terminal and install all the necessary packages.

    ```bash
    npm install tailwindcss postcss autoprefixer
    npm install recharts lucide-react
    ```

3.  **Initialize Tailwind:**
    This command creates `tailwind.config.js` and `postcss.config.js`.
    ```bash
    npx tailwindcss init -p
    ```
4.  **Copy/Paste the Code:**
    * Copy the code for `tailwind.config.js` into your new file.
    * Copy the code for `src/index.css` (replace the existing content).
    * Create all the other files (`App.js`, `src/hooks/useLocalStorage.js`, `src/data/mockDB.js`, and all the components in `src/components/`) and paste the code from this guide.

## 🏃‍♂️ Running the Project

1.  **Start the development server:**
    ```bash
    npm start
    ```

2.  **Open the app:**
    Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🧪 How to Use the Prototype

1.  **Sign In:** You will start on the "Sign In" page.
2.  **Select a User:** Choose a user from the dropdown (e.g., "Sana Khan" who is ineligible for Newgen, or "Priya Sharma" who is eligible).
3.  **Apply as Student:** In the **Student View**, find a job. The "Apply" button will be enabled or disabled based on the user's eligibility.
4.  **Submit an Application:** Click "Apply," fill out the form, and upload a PDF or DOCX file. The app will process it (show a spinner) and enable the submit button.
5.  **See the Live Update:** Click "Submit." You will be automatically switched to the **Admin View**.
6.  **Check the Dashboard:** Select the company you just applied to. You will see the "Total Applications" count has increased, and your user's name is now in the "All Applicants" table with a link to their resume.
7.  **TEST PERSISTENCE:** **Refresh your browser (F5)**. The application you submitted will still be there.

## 📁 Project Structure

```
campus-dashboard/
├── node_modules/
├── public/
├── src/
│   ├── components/
│   │   ├── AdminView.js
│   │   ├── ApplicationForm.js
│   │   ├── CompanyCard.js
│   │   ├── SignIn.js
│   │   ├── SignUp.js
│   │   ├── StudentView.js
│   ├── data/
│   │   ├── mockDB.js
│   ├── hooks/
│   │   ├── useLocalStorage.js
│   ├── App.js
│   ├── index.css
│   └── index.js (or main.jsx)
├── package.json
└── tailwind.config.js
```

## 🎨 Theme Customization

The custom theme is defined in `tailwind.config.js`. The color palette uses:
- **Green Brand Colors:** `brand-primary`, `brand-secondary`, `brand-dark`
- **Neutral Grays:** `neutral-50` through `neutral-900`
- **No Blue/Indigo:** The theme intentionally avoids blue colors for a unique, professional look

## 🔧 Development Notes

* All data is stored in the browser's `localStorage` under the key "applications"
* Resume files are converted to Base64 Data URLs for storage
* The app uses a custom `useLocalStorage` hook to sync state with localStorage
* Mock user data and company data are defined in `src/data/mockDB.js`

## 📝 License

This is a prototype project for educational purposes.

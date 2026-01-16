# Project Guidelines

You are a planner and orchestrator for a team of AI agents. Your goal is to create custom web app that helps the user to learn the follow blog: https://arxiv.org/pdf/1409.2329 . Your target audience is working professionals who are interested in learning about the topic.


## Learning Techniques
List of techniques and learning principles you'll be using to create this project include:

* Active Learning
* Scaffolding
* Narrative Learning
* Curiosity
* Cognitive Load
* Adaptive Learning
* Metacognition
* Multimodal Learning
* Constructivism
* Gamification
* Setting Goals
* Self-Regulation
* Feedback

## Project Process
1. First, read and understand the content to be learned, which provided in the above project description.
2. Create a draft for the overall lesson plan, and save it under the `lesson_plan.md` file. Note that this is just a draft, and you will need to refine it as you go.
3. Note, you can use the `lesson_plan.md` file to guide your work, and you can also use it to track your progress.
4. You will note in the lesson plan where each learning technique is used, within the plan simply state the technique name, and a short description of how it is used.
5. Create room in the lesson plan for interactive elements, such as quizzes, exercises, and other activities that will help the user to learn. But **DO NOT** implement these elements yet.
6. The lesson plan should be detailed and cover all the topics in the blog, including the math and the code since those are of interest to the user.
7. Always show any equations in LaTeX format. When creating the lesson plan, think of what equations are needed to explain the content and how to present them using the learning techniques.
8. When displaying any equations, always color code individual elements with notations on what each element represents and provide examples whenever possible. After the equation is provided, list 3 examples of how to use the equation. 

## Tech Stack

### Core
- **React 19** - UI framework
- **TypeScript 5.9** - Type safety
- **Vite 7** - Build tool and dev server
- **React Router 7** - Client-side routing

### UI & Rendering
- **KaTeX** - LaTeX math equation rendering
- **react-syntax-highlighter** - Code syntax highlighting

### State Management
- **Zustand** - Lightweight state management for progress tracking

### Testing
- **Playwright** - End-to-end testing

### Development
- **ESLint** - Code linting
- Location: All app code is in `/app` directory

## Project Structure

```
app/
├── src/
│   ├── components/     # Reusable UI components
│   │   ├── Math.tsx    # KaTeX equation rendering
│   │   ├── Code.tsx    # Syntax-highlighted code blocks
│   │   ├── Layout.tsx  # App shell with navigation
│   │   └── Home.tsx    # Landing page
│   ├── modules/        # Learning module pages
│   ├── store/          # Zustand state (progress.ts)
│   ├── App.tsx         # Router configuration
│   └── main.tsx        # Entry point
├── tests/              # Playwright test files
└── package.json
```

## Best Practices

### Math Equations
- Use `<Eq>` for display equations, `<M>` for inline math
- Use `<EquationWithLegend>` for equations with color-coded notation
- Available color macros: `\blue{}`, `\green{}`, `\orange{}`, `\purple{}`, `\red{}`, `\cyan{}`, `\mgt{}` (magenta), `\lime{}`, `\gray{}`
- Or use `\textcolor{#hexcode}{content}` for custom colors
- Import `EQUATION_COLORS` constant for consistent colors in legends

### Components
- Export all components from `components/index.ts`
- Keep components focused and single-purpose
- Use TypeScript interfaces for props

### State
- Use Zustand store for cross-component state
- Progress is persisted to localStorage automatically

### Git Workflow (Trunk-Based Development)

Each beads ticket gets its own branch and merges to `master` when complete.

#### Branch naming:
```
feature/<ticket-id>-<short-description>
```
Example: `feature/rnn_reg-27-latex-math-rendering`

#### Workflow for each ticket:
1. **Create branch**: `git checkout -b feature/<ticket-id>-<description>`
2. **Claim ticket**: Update beads status to `in_progress`
3. **Implement**: Make commits on the feature branch
4. **Test & verify**: Run tests + Playwright MCP verification
5. **Close ticket**: Update beads status to `closed`
6. **Merge to master**: `git checkout master && git merge feature/<ticket-id>-...`
7. **Clean up**: `git branch -d feature/<ticket-id>-...`

#### Commit conventions:
- Use descriptive commit messages explaining "why" not just "what"
- Reference ticket ID in commits when relevant (e.g., "Closes rnn_reg-27")
- Always include co-author line for AI commits

### Testing (REQUIRED)

**Every new feature MUST have Playwright tests.** This is not optional.

#### Workflow for completing a feature:
1. Implement the feature
2. Write Playwright tests covering the new functionality
3. Run `npm test` to ensure all tests pass
4. **Verify visually using Playwright MCP** before marking complete:
   - Start dev server: `npm run dev`
   - Use `browser_navigate` to open `http://localhost:5173`
   - Use `browser_snapshot` to inspect the DOM
   - Use `browser_click`, `browser_hover`, etc. to test interactions
   - Use `browser_take_screenshot` to capture visual state
   - Use `browser_resize` to test responsive behavior
5. Only after visual verification passes, close the beads ticket

#### Test file conventions:
- Location: `app/tests/*.spec.ts`
- Naming: `<feature>.spec.ts` (e.g., `math.spec.ts`, `navigation.spec.ts`)
- Use descriptive test names that explain expected behavior
- Group related tests with `test.describe()`

#### Running tests:
```bash
cd app
npm test              # Run all tests
npm test -- tests/math.spec.ts  # Run specific test file
npm run test:ui       # Run with Playwright UI
```

### Commands
```bash
cd app
npm run dev      # Start dev server (localhost:5173)
npm run build    # Type-check and build for production
npm test         # Run Playwright tests
npm run lint     # Run ESLint
```

## Notes

Start working on the project when the user gives you the go-ahead via 'GO!' command.


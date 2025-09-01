import { db } from "../src/lib/db"
import { UserRole, ResourceType } from "../src/types"
import { hash } from "bcryptjs"

async function main() {
  console.log("Seeding database...")

  // Hash passwords for better-auth compatibility
  const adminPassword = await hash("admin123", 12)
  const instructorPassword = await hash("instructor123", 12)
  const studentPassword = await hash("student123", 12)

  // Create admin user
  const admin = await db.user.upsert({
    where: { email: "admin@atomcode.dev" },
    update: {},
    create: {
      email: "admin@atomcode.dev",
      name: "Admin User",
      role: UserRole.ADMIN,
    },
  })

  // Create instructor user
  const instructor = await db.user.upsert({
    where: { email: "instructor@example.com" },
    update: {},
    create: {
      email: "instructor@example.com",
      name: "Jane Smith",
      role: UserRole.INSTRUCTOR,
    },
  })

  // Create sample student user
  const student = await db.user.upsert({
    where: { email: "student@example.com" },
    update: {},
    create: {
      email: "student@example.com",
      name: "John Doe",
      role: UserRole.USER,
    },
  })

  // Create sample course
  const course = await db.course.create({
    data: {
      title: "Advanced React Development",
      description: "Master advanced React patterns, state management, and performance optimization techniques",
      thumbnail: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&h=400&fit=crop",
      instructorId: instructor.id,
    },
  })

  // Create modules for the course
  const module1 = await db.module.create({
    data: {
      title: "React Fundamentals Refresher",
      description: "Quick review of core React concepts",
      order: 1,
      courseId: course.id,
    },
  })

  const module2 = await db.module.create({
    data: {
      title: "Advanced State Management",
      description: "Deep dive into state management patterns",
      order: 2,
      courseId: course.id,
    },
  })

  const module3 = await db.module.create({
    data: {
      title: "Performance Optimization",
      description: "Techniques for optimizing React applications",
      order: 3,
      courseId: course.id,
    },
  })

  // Create sections for Module 1
  const section1_1 = await db.section.create({
    data: {
      title: "React Hooks Deep Dive",
      description: "Understanding useState, useEffect, and custom hooks",
      content: `# React Hooks Deep Dive

React Hooks are functions that let you "hook into" React state and lifecycle features from function components.

## useState Hook
The useState hook lets you add state to functional components:

\`\`\`javascript
import React, { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);
  
  return (
    <div>
      <p>You clicked {count} times</p>
      <button onClick={() => setCount(count + 1)}>
        Click me
      </button>
    </div>
  );
}
\`\`\`

## useEffect Hook
The useEffect hook lets you perform side effects in functional components:

\`\`\`javascript
import React, { useState, useEffect } from 'react';

function Example() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    document.title = \`You clicked \${count} times\`;
  });

  return (
    <div>
      <p>You clicked {count} times</p>
      <button onClick={() => setCount(count + 1)}>
        Click me
      </button>
    </div>
  );
}
\`\`\`

## Custom Hooks
You can extract component logic into reusable functions:

\`\`\`javascript
import { useState, useEffect } from 'react';

function useCounter(initialValue = 0) {
  const [count, setCount] = useState(initialValue);
  
  const increment = () => setCount(count + 1);
  const decrement = () => setCount(count - 1);
  const reset = () => setCount(initialValue);
  
  return { count, increment, decrement, reset };
}
\`\`\``,
      videoUrl: "https://example.com/video1.mp4",
      videoDuration: 900,
      muxPlaybackId: "DS00Spx1CV902MCtPj5WknGlR102V5HFkDe",
      order: 1,
      moduleId: module1.id,
    },
  })

  const section1_2 = await db.section.create({
    data: {
      title: "Component Patterns",
      description: "Common React component patterns and best practices",
      content: `# Component Patterns

## Compound Components
Compound components are a pattern where components work together to form a complete UI:

\`\`\`javascript
import React, { createContext, useContext, useState } from 'react';

const TabsContext = createContext();

function Tabs({ children, defaultValue }) {
  const [activeTab, setActiveTab] = useState(defaultValue);
  
  return (
    <TabsContext.Provider value={{ activeTab, setActiveTab }}>
      <div className="tabs">{children}</div>
    </TabsContext.Provider>
  );
}

function TabList({ children }) {
  return <div className="tab-list">{children}</div>;
}

function Tab({ children, value }) {
  const { activeTab, setActiveTab } = useContext(TabsContext);
  
  return (
    <button 
      className={\`tab \${activeTab === value ? 'active' : ''}\`}
      onClick={() => setActiveTab(value)}
    >
      {children}
    </button>
  );
}

function TabPanel({ children, value }) {
  const { activeTab } = useContext(TabsContext);
  
  return activeTab === value ? <div className="tab-panel">{children}</div> : null;
}
\`\`\`

## Render Props
Render props is a technique for sharing code between components using a prop whose value is a function:

\`\`\`javascript
import React from 'react';

function MouseTracker({ render }) {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  
  const handleMouseMove = (event) => {
    setPosition({ x: event.clientX, y: event.clientY });
  };
  
  return (
    <div style={{ height: '100vh' }} onMouseMove={handleMouseMove}>
      {render(position)}
    </div>
  );
}

// Usage
<MouseTracker render={({ x, y }) => (
  <h1>The mouse position is ({x}, {y})</h1>
)} />
\`\`\`

## Higher-Order Components (HOCs)
HOCs are functions that take a component and return a new component with additional props:

\`\`\`javascript
import React from 'react';

function withLogging(WrappedComponent) {
  return function WithLogging(props) {
    React.useEffect(() => {
      console.log('Component mounted:', WrappedComponent.name);
      return () => {
        console.log('Component unmounted:', WrappedComponent.name);
      };
    }, []);
    
    return <WrappedComponent {...props} />;
  };
}

// Usage
const EnhancedComponent = withLogging(MyComponent);
\`\`\``,
      videoUrl: "https://example.com/video2.mp4",
      videoDuration: 1200,
      muxPlaybackId: "DS00Spx1CV902MCtPj5WknGlR102V5HFkDe",
      order: 2,
      moduleId: module1.id,
    },
  })

  // Create sections for Module 2
  const section2_1 = await db.section.create({
    data: {
      title: "Context API",
      description: "Using React Context for state management",
      content: `# Context API

React Context provides a way to pass data through the component tree without having to pass props down manually at every level.

## Creating Context
\`\`\`javascript
import React, { createContext, useContext, useState } from 'react';

const ThemeContext = createContext();

function ThemeProvider({ children }) {
  const [theme, setTheme] = useState('light');
  
  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}
\`\`\`

## Using Context
\`\`\`javascript
function ThemedButton() {
  const { theme, setTheme } = useTheme();
  
  return (
    <button 
      style={{ 
        background: theme === 'light' ? '#fff' : '#333',
        color: theme === 'light' ? '#333' : '#fff'
      }}
      onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
    >
      Toggle Theme
    </button>
  );
}
\`\`\`

## Context with Complex State
\`\`\`javascript
const UserContext = createContext();

function UserProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  
  const login = async (credentials) => {
    setLoading(true);
    try {
      const response = await fetch('/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(credentials)
      });
      const userData = await response.json();
      setUser(userData);
    } catch (error) {
      console.error('Login failed:', error);
    } finally {
      setLoading(false);
    }
  };
  
  const logout = () => {
    setUser(null);
  };
  
  return (
    <UserContext.Provider value={{ user, login, logout, loading }}>
      {children}
    </UserContext.Provider>
  );
}
\`\`\``,
      videoUrl: "https://example.com/video3.mp4",
      videoDuration: 1500,
      muxPlaybackId: "DS00Spx1CV902MCtPj5WknGlR102V5HFkDe",
      order: 1,
      moduleId: module2.id,
    },
  })

  const section2_2 = await db.section.create({
    data: {
      title: "Redux Toolkit",
      description: "Modern Redux with Redux Toolkit",
      content: `# Redux Toolkit

Redux Toolkit is the official, recommended way to write Redux logic.

## Setting up Redux Toolkit
\`\`\`javascript
import { configureStore, createSlice } from '@reduxjs/toolkit';

// Create a slice
const counterSlice = createSlice({
  name: 'counter',
  initialState: { value: 0 },
  reducers: {
    increment: (state) => {
      state.value += 1;
    },
    decrement: (state) => {
      state.value -= 1;
    },
    incrementByAmount: (state, action) => {
      state.value += action.payload;
    },
  },
});

export const { increment, decrement, incrementByAmount } = counterSlice.actions;

// Configure the store
const store = configureStore({
  reducer: {
    counter: counterSlice.reducer,
  },
});
\`\`\`

## Using Redux in React Components
\`\`\`javascript
import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { increment, decrement, incrementByAmount } from './counterSlice';

function Counter() {
  const count = useSelector((state) => state.counter.value);
  const dispatch = useDispatch();

  return (
    <div>
      <h1>Count: {count}</h1>
      <button onClick={() => dispatch(increment())}>Increment</button>
      <button onClick={() => dispatch(decrement())}>Decrement</button>
      <button onClick={() => dispatch(incrementByAmount(5))}>
        Increment by 5
      </button>
    </div>
  );
}
\`\`\`

## Async Operations with CreateAsyncThunk
\`\`\`javascript
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';

// Create async thunk
export const fetchUserById = createAsyncThunk(
  'users/fetchById',
  async (userId, thunkAPI) => {
    const response = await fetch(\`/api/users/\${userId}\`);
    const data = await response.json();
    return data;
  }
);

const userSlice = createSlice({
  name: 'user',
  initialState: { entity: {}, loading: 'idle' },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchUserById.pending, (state) => {
        state.loading = 'loading';
      })
      .addCase(fetchUserById.fulfilled, (state, action) => {
        state.loading = 'succeeded';
        state.entity = action.payload;
      })
      .addCase(fetchUserById.rejected, (state, action) => {
        state.loading = 'failed';
      });
  },
});
\`\`\``,
      videoUrl: "https://example.com/video4.mp4",
      videoDuration: 1800,
      muxPlaybackId: "DS00Spx1CV902MCtPj5WknGlR102V5HFkDe",
      order: 2,
      moduleId: module2.id,
    },
  })

  // Create sections for Module 3
  const section3_1 = await db.section.create({
    data: {
      title: "React.memo and useMemo",
      description: "Optimizing component performance with memoization",
      content: `# Performance Optimization

## React.memo
React.memo is a higher-order component that memoizes the rendered output of a component:

\`\`\`javascript
import React from 'react';

const ExpensiveComponent = React.memo(({ data }) => {
  console.log('ExpensiveComponent rendered');
  return (
    <div>
      {data.map(item => (
        <div key={item.id}>{item.name}</div>
      ))}
    </div>
  );
});

// The component will only re-render if its props change
\`\`\`

## useMemo Hook
The useMemo hook memoizes expensive calculations:

\`\`\`javascript
import React, { useState, useMemo } from 'react';

function ExpensiveCalculation({ numbers }) {
  const [multiplier, setMultiplier] = useState(1);
  
  const expensiveResult = useMemo(() => {
    console.log('Expensive calculation performed');
    return numbers.reduce((sum, num) => sum + num, 0) * multiplier;
  }, [numbers, multiplier]);
  
  return (
    <div>
      <p>Result: {expensiveResult}</p>
      <button onClick={() => setMultiplier(multiplier + 1)}>
        Multiply by {multiplier + 1}
      </button>
    </div>
  );
}
\`\`\`

## useCallback Hook
The useCallback hook memoizes function references:

\`\`\`javascript
import React, { useState, useCallback } from 'react';

function ParentComponent() {
  const [count, setCount] = useState(0);
  
  const handleClick = useCallback(() => {
    setCount(prevCount => prevCount + 1);
  }, []); // Empty dependency array means this function never changes
  
  return (
    <div>
      <ChildComponent onClick={handleClick} />
      <p>Count: {count}</p>
    </div>
  );
}

const ChildComponent = React.memo(({ onClick }) => {
  console.log('ChildComponent rendered');
  return <button onClick={onClick}>Increment</button>;
});
\`\`\``,
      videoUrl: "https://example.com/video5.mp4",
      videoDuration: 1350,
      muxPlaybackId: "DS00Spx1CV902MCtPj5WknGlR102V5HFkDe",
      order: 1,
      moduleId: module3.id,
    },
  })

  // Create resources for sections
  await db.resource.createMany({
    data: [
      // Resources for Section 1.1
      {
        title: "React Hooks Documentation",
        type: ResourceType.LINK,
        url: "https://reactjs.org/docs/hooks-intro.html",
        description: "Official React Hooks documentation",
        sectionId: section1_1.id,
      },
      {
        title: "Custom Hooks Examples",
        type: ResourceType.DOCUMENT,
        content: `# Custom Hooks Examples

## useLocalStorage Hook
\`\`\`javascript
import { useState, useEffect } from 'react';

function useLocalStorage(key, initialValue) {
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.error(error);
      return initialValue;
    }
  });

  const setValue = (value) => {
    try {
      setStoredValue(value);
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error(error);
    }
  };

  return [storedValue, setValue];
}
\`\`\`

## useFetch Hook
\`\`\`javascript
import { useState, useEffect } from 'react';

function useFetch(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(url);
        const result = await response.json();
        setData(result);
      } catch (error) {
        setError(error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [url]);

  return { data, loading, error };
}
\`\`\``,
        description: "Collection of custom hook examples",
        sectionId: section1_1.id,
      },
      {
        title: "React Hooks Cheatsheet",
        type: ResourceType.PDF,
        url: "https://example.com/react-hooks-cheatsheet.pdf",
        description: "Quick reference for React Hooks",
        sectionId: section1_1.id,
      },

      // Resources for Section 1.2
      {
        title: "Component Patterns Guide",
        type: ResourceType.DOCUMENT,
        content: `# Component Patterns Best Practices

## When to Use Each Pattern

### Compound Components
- Use when you have multiple related components that need to share state
- Good for complex UI components like tabs, accordions, modals
- Provides clean API for consumers

### Render Props
- Use when you need to share component logic
- Good for cross-cutting concerns like data fetching, form handling
- More flexible than HOCs

### Higher-Order Components
- Use when you need to enhance multiple components with the same functionality
- Good for authentication, logging, analytics
- Being phased out in favor of hooks

## Performance Considerations

1. **Avoid unnecessary re-renders**: Use React.memo, useMemo, and useCallback
2. **Keep components small**: Single responsibility principle
3. **Use keys properly**: Helps React identify which items have changed
4. **Avoid inline functions**: They create new instances on every render`,
        description: "Best practices for React component patterns",
        sectionId: section1_2.id,
      },

      // Resources for Section 2.1
      {
        title: "Context API Best Practices",
        type: ResourceType.LINK,
        url: "https://kentcdodds.com/blog/how-to-use-react-context-effectively",
        description: "Kent C. Dodds on effective Context API usage",
        sectionId: section2_1.id,
      },
      {
        title: "Context vs Props Drilling",
        type: ResourceType.DOCUMENT,
        content: `# Context vs Props Drilling

## Props Drilling
Props drilling occurs when you pass props through multiple levels of components.

**Problem:**
\`\`\`javascript
function App() {
  const [theme, setTheme] = useState('light');
  return (
    <div>
      <Header theme={theme} />
      <Content theme={theme} setTheme={setTheme} />
    </div>
  );
}

function Header({ theme }) {
  return <h1 style={{ color: theme === 'light' ? '#333' : '#fff' }}>My App</h1>;
}

function Content({ theme, setTheme }) {
  return (
    <div>
      <MainContent theme={theme} />
      <Sidebar theme={theme} setTheme={setTheme} />
    </div>
  );
}

function Sidebar({ theme, setTheme }) {
  return (
    <div>
      <ThemeSwitcher theme={theme} setTheme={setTheme} />
    </div>
  );
}

function ThemeSwitcher({ theme, setTheme }) {
  return (
    <button onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}>
      Toggle Theme
    </button>
  );
}
\`\`\`

**Solution with Context:**
\`\`\`javascript
const ThemeContext = createContext();

function App() {
  const [theme, setTheme] = useState('light');
  
  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      <div>
        <Header />
        <Content />
      </div>
    </ThemeContext.Provider>
  );
}

function Header() {
  const { theme } = useContext(ThemeContext);
  return <h1 style={{ color: theme === 'light' ? '#333' : '#fff' }}>My App</h1>;
}

function ThemeSwitcher() {
  const { theme, setTheme } = useContext(ThemeContext);
  return (
    <button onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}>
      Toggle Theme
    </button>
  );
}
\`\`\``,
        description: "Comparison of Context API and props drilling",
        sectionId: section2_1.id,
      },

      // Resources for Section 2.2
      {
        title: "Redux Toolkit Official Docs",
        type: ResourceType.LINK,
        url: "https://redux-toolkit.js.org/",
        description: "Official Redux Toolkit documentation",
        sectionId: section2_2.id,
      },
      {
        title: "Redux Toolkit Tutorial",
        type: ResourceType.VIDEO,
        url: "https://example.com/redux-toolkit-tutorial.mp4",
        description: "Video tutorial on Redux Toolkit",
        sectionId: section2_2.id,
      },

      // Resources for Section 3.1
      {
        title: "React Performance Optimization Guide",
        type: ResourceType.LINK,
        url: "https://reactjs.org/docs/optimizing-performance.html",
        description: "Official React performance optimization guide",
        sectionId: section3_1.id,
      },
      {
        title: "React DevTools Profiler",
        type: ResourceType.DOCUMENT,
        content: `# Using React DevTools Profiler

## Installation
1. Install React DevTools browser extension
2. Open Developer Tools (F12)
3. Go to the "Profiler" tab

## Recording Performance
1. Click the record button (blue circle)
2. Interact with your application
3. Stop recording
4. Analyze the results

## Understanding the Flamegraph
- **Width**: Represents how long a component took to render
- **Height**: Represents the depth of the component tree
- **Colors**: Different colors indicate different render times

## Common Performance Issues
1. **Unnecessary re-renders**: Components re-rendering when props haven't changed
2. **Heavy computations**: Expensive calculations running on every render
3. **Large component trees**: Too many components rendering at once
4. **Inefficient lists**: Not using proper keys or virtualization

## Optimization Strategies
1. **Use React.memo**: For components that render the same result with the same props
2. **Use useMemo**: For expensive calculations
3. **Use useCallback**: For function references
4. **Virtualize long lists**: Use libraries like react-window or react-virtualized
5. **Code splitting**: Use React.lazy and Suspense for lazy loading`,
        description: "Guide to using React DevTools Profiler",
        sectionId: section3_1.id,
      },
    ],
  })

  // Create enrollment for student
  await db.enrollment.create({
    data: {
      userId: student.id,
      courseId: course.id,
      progress: 0,
      completedSections: "[]",
    },
  })

  console.log("Database seeded successfully!")
  console.log("Admin credentials: admin@atomcode.dev / admin123")
  console.log("Instructor credentials: instructor@example.com / instructor123")
  console.log("Student credentials: student@example.com / student123")
  console.log("Note: Passwords are hashed with bcrypt for better-auth compatibility")
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await db.$disconnect()
  })
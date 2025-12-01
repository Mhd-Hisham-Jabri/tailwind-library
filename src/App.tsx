import Button from './components/custom/Button'
import { Moon, Sun } from 'lucide-react'
import "./styles/globals.css"
import Input from './components/custom/Input'
function App() {

  return (
    <>
   <div className="flex items-center gap-2 transition-all">
            <Button
          variant="outline"
              size="icon"
              aria-label="Toggle theme"
              className="relative"
            >
              <Sun className="h-[1.2rem] w-[1.2rem] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
              <Moon className="absolute h-[1.2rem] w-[1.2rem] rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
              <span className="sr-only">Toggle theme</span>
            </Button>
            <Button
          variant="default"
            >
            Primary
            </Button>
            <Button
          variant="secondary"
            >
            Secondary
            </Button>
          </div>
      <Input
      label='hello'
      />
          </>
  )
}

export default App

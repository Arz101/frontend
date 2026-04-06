import { useState } from 'react'
import { Button } from './components/ui/button'

import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSeparator,
  FieldSet,
} from "./components/ui/field"
import { Input } from '@base-ui/react/input'


function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="w-full max-w-md">
      <form>
        <FieldGroup>
          <FieldSet>
            <FieldLegend>LOGIN</FieldLegend>
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="checkout-7j9-card-name-43j">
                  Username
                </FieldLabel>
                <Input
                  id="checkout-7j9-card-name-43j"
                  placeholder="username"
                  required
                />
              </Field>
            </FieldGroup>
          </FieldSet>
        </FieldGroup>
      </form>
      <Button>Click me</Button>
    </div>
  )
}

export default App

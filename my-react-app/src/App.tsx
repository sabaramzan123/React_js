
import './App.css'
import Counter from './components/counter'
import ClickEventExample from './components/events/clickEventExample'
import FocusInputEventExample from './components/events/handlingFocusEvents'
import ContactFormEventExample from './components/events/handlingFormSubmission'
import KeyPressInputEventExample from './components/events/handlingKeyboardEvents'
import MouseTrackerEventExample from './components/events/handlingMouseEvents'
import NameInputEventExample from './components/events/inputEventExample'
import LifecycleExample from './components/lifeCycle'
import Welcome from './components/welcome'

function App() {
  return (
    <div>
        <h1>Hello</h1>
        <Welcome name="Saba"/>
        <Welcome name="Sana"/>
        <Counter/>
        <LifecycleExample/>
        <ClickEventExample/>
        <NameInputEventExample/>
        <ContactFormEventExample/>
        <MouseTrackerEventExample/>
        <KeyPressInputEventExample/>
        <FocusInputEventExample/>
    </div>
  )
}

export default App

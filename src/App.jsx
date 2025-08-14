import './App.css'
// import RefForm from './Components/RefForm/RefForm'
import ReusableForm from './Components/ReusableForm/ReusableForm'
// import SimpleForm from './Components/SimpleForm/SimpleForm'
// import StatefulForm from './Components/StatefulForm/StatefulForm'
//import GrandFather from './Components/GrandFather/GrandFather'

function App() {
  const handleSignUpSubmit = data =>{
    console.log('sign up data',data)
}

  return (
    <>
        {/* <h1>My Form</h1>
        <GrandFather></GrandFather> */}
        <h1>Form</h1>
        {/* <SimpleForm></SimpleForm> */}
        {/* <StatefulForm></StatefulForm> */}
        {/* <RefForm></RefForm> */}
        <ReusableForm
         formTitle={"Sign up"}
         handleSubmit={handleSignUpSubmit}>
          <div>
            <h2>sign up</h2>
            <p>please sign up now</p>
          </div>
         </ReusableForm>
        <ReusableForm formTitle={"Update Profile"} submitBtnText='Update'></ReusableForm>
    </>
  )
}

export default App

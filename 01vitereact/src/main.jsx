import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import React from 'react'


// custom component or React component
function MyApp(){
    return (
        <div>
            <h1>Custom App ! Deepak</h1>
        </div>
    )
}

// 1. Jsx element
const anotherElement = (
    <a href="https://google.com" target='_blank'>Visit google</a>
)
const anotherUser = "eeeee waaalaaa lleeeee"

// 2. React.createElement version (JSX ka backend form)
const reactElement = React.createElement(
    'a', //keys
    {href: 'https://google.com', target: '_blank'}, // referances
    'click me to visit google',  // props
    anotherUser
)

createRoot(document.getElementById('root')) // isme jo pass karoge, wahi DOM me inject hoga.
.render(
   
   <StrictMode>
    {/* Uncomment jo render karna hai */}
    {/* anotherElement */}
    {/* <MyApp /> */}
    {reactElement}
    <App />
  </StrictMode>

)

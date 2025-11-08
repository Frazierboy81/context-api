import { useContext } from "react"
import ThemeContext from "../context/ThemeContext"



function Content() {
    const {theme} = useContext(ThemeContext)
    console.log(theme);
    
    return(

        <div>
            <h2>Some Content</h2>

            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Possimus modi rerum numquam sequi pariatur explicabo similique? Blanditiis voluptatem nostrum aut perferendis eveniet iste, excepturi assumenda! Mollitia autem sunt eligendi odit.</p>
        </div>
    )
}

export default Content;
import { useState } from "react";
import emojis from "./data";

function App(){
    return <div>
        <Heading />
        <EmojiList />
        <Footer />
    </div>;
}

function Heading(){
    return <h1>EMOJI DICTIONARY</h1>
}

function EmojiList(){
    return <div className="EmojiList">
        {emojis.map((e) => <div key={e.id}><Emoji data={e}/></div>)}
    </div>
}

function Emoji({data}){
    const [eId, setEId] = useState(0);

    function handleClick(id){
      setEId(id !== eId? id : 0);
    }

    return <div className="EmojiButtons">
        <button onClick={() => handleClick(data.id)} className={data.id === eId?"selected":""}>{data.id === eId ? <Description data={data} />: data.emoji}</button>
    </div>
}


function Description({data}){
    return <div>
        <h2>{data.emoji}</h2>
        <h3>{data.name}</h3>
        <p>{data.description}</p>
    </div>
}

function Footer(){
    return <footer>
        Made By Anshika Sharma ❤️
    </footer>
}

export default App;
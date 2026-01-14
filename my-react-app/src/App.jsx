import React from "react";
import "./App.css";
import GetEmojiCard from "../components/emojicard";
import emojipedia from "../components/emojipedia";

function App() {
    return (
        <div>
            <h1>
                <span>emojipedia</span>
            </h1>

            <dl className="dictionary">
                {emojipedia.map((emoji) => (
                    <GetEmojiCard
                        key={emoji.id}
                        emoji={emoji.emoji}
                        name={emoji.name}
                        meaning={emoji.meaning}
                    />
                ))}
            </dl>
        </div>
    );
}

export default App;

import {useState } from 'react';

export default function Fruit(){
	const [fruitInput, setFruitInput] = useState("");
	const [fruits, setFruits] = useState([]);


	const addFruit = ()=>{
		if(fruitInput.trim() === "") return;

		setFruits([...fruits, fruitInput]);
		setFruitInput("");
	};

	return(
		<div style = {{padding: "20px" }}>
		<h2> Favorite Fruits</h2>
		<input 
		type ="text"
		value = {fruitInput}
		onChange={(e) => setFruitInput(e.target.value)}
		palceholder="Enter a fruit"
		/>
		<button onClick ={addFruit}>Add</button>
		<ul>
		{fruits.map((fruit, index) => (
			<li key={index}>{fruit}</li>
			))}
		</ul>
	</div>
	);
}
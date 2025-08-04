import { useState } from "react"

export default function Layout () {

    //Nombre de la variable debe representar su función
    const [ name, setName ] = useState('')
    const [ edad, setEdad ] = useState('')

    const [ number, setNumber ] = useState(0)

    const handleChangeName = (e) => setName(e.target.value)
    const handleChangeEdad = (e) => setEdad(e.target.value)

    const handleWelcome = () => {

        if (!name || !edad) {
            alert('Ingrese tus datos')
            return;
        }

        if (edad >= 18) {
            alert(`Bienvenido ${name}`)
        } else {
            alert(`Tienes ${edad} años no puedes ingresar`)
        }
    }

    const handleIncrement = () => setNumber(number + 1)
    const handleDecrement = () => setNumber(number > 0 ? number - 1 : number)

    return (

        <div>

            <h1>Usar el useState</h1>
            <h3 style={{display: 'none'}}>Bienvenido</h3>
            <div style={{display: 'none'}}>
                <input className="entry" placeholder="Ingresa tu nombre" onChange={handleChangeName} />
                <input className="entry" placeholder="Ingresa tu edad" onChange={handleChangeEdad}/>
                <button onClick={handleWelcome}>Saludar</button>
            </div>

            <div style={{display: 'flex', justifyContent: 'center'}}>
                <button onClick={handleDecrement}>-</button>
                <div style={{width: '40px', height: '40px', display: 'grid', placeItems: 'center'}}>{number}</div>
                <button onClick={handleIncrement}>+</button>
            </div>

        </div>

    )

}
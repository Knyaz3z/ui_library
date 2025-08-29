import Button from "./components/Button/Button";
import {colors} from "./components/Button/colors";


function App() {


    return (
        <>

            <div className={'buttons container'} style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '1rem'
            }}>
                <h1>My library. Buttons</h1>
                {Object.keys(colors).map((colorName) => (
                    <Button
                        key={colorName}
                        size="small"
                        bgColor={colors[colorName]}
                        maxWidth={'7rem'}
                    >
                        {colorName}
                    </Button>
                ))}
            </div>
            <br/><br/>
            <Button color={'#fafafa'} variant={'secondary'}>
                Моя кнопка
            </Button>
        </>
    )
}

export default App

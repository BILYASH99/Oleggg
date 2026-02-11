import React, {useEffect, useState} from 'react';
import Schet from './schet.tsx'
import rod1 from "./assets/rod2.png"
import rod2 from "./assets/rod1.png"

function Od() {
    const [count, setCount] = useState(0);
    const [onput, setOnput] = useState(false);
    const [sourceFishingRoad, setSourceFishingRoad] = useState(rod1 );


    useEffect(() => {
        if (onput) {
            setSourceFishingRoad(rod2)
        } else {
            setSourceFishingRoad(rod1)
        }
    }, [onput]);

    return (
        <>
            <div
                className="fish"><br />
                <Schet value={count} />/
            </div>
            <div>
                <button onClick={
                    () => {
                        setCount(count + 1)
                        setOnput(!onput)
                    }
                }
                        style={{
                            background: 'none',
                            border: 'none',
                            padding: 0,
                            cursor: 'pointer',
                            outline: 'none'
                        }}
                >
                    <img src={sourceFishingRoad}
                         style={{width: '1000px', transition: 'transform 0.1s',marginTop: '200px' ,marginLeft: '200px'}}
                    />
                </button>
            </div>
        </>
    )
}
export default Od;
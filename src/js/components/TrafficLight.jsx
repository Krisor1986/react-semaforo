import { useState } from "react";




function TrafficLight() {
    const [color, setColor] = useState("red");
    console.log(color);
    return (
        <div className="traffic-light">
            <div className="pole">

            </div>
            <div className="light-box">
                <div className={`light red ${color === "red" ? "selected" : ""}`} onClick={() => setColor("red")}>
                </div>

                <div className={`light yellow ${color === "yellow" ? "selected" : ""}`} onClick={() => setColor("yellow")}>
                </div><div className={`light green ${color === "green" ? "selected" : ""}`} onClick={() => setColor("green")}>
                </div>
            </div>
            


        </div>
    )
}
export default TrafficLight;

const divisors = [100000, 10000, 1000, 100, 10, 1];

const SecondsCounter = ({ seconds }) => {
    return (
        <div className="container-fluid d-flex justify-content-center align-items-center vh-100">
            <div className="row justify-content-center gx-2">
                <div className="col-auto">
                    <div className="counter-box"> 🕒 </div>
                </div>

                {divisors.map(divisor => (
                    <div key={divisor} className="col-auto">
                        <div className=" counter-box">
                            {Math.floor(seconds / divisor) % 10}
                        </div>

                    </div>
                ))}
            </div>

        </div>
    )
}

export default SecondsCounter;
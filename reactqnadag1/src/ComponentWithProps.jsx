function ComponentWithProps({name, age, vocation}){
return (
    <div className="card">
    <h2>Hello I am {name}!</h2>
    <p>Age: {age}</p>
    <p>I work as a {vocation}</p>
    </div>
)
}

export {ComponentWithProps}
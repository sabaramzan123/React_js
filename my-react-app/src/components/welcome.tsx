type WelcomeProps = {
    name: string;
}
function Welcome(props: WelcomeProps){
    return <h1>Welcome to React {props.name}</h1>
}

export default Welcome;
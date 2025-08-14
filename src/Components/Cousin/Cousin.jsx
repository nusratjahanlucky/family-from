import Friend from "../Friend/Friend";

const Cousin = ({name}) => {
    return (
        <div>
            <h2>Cousin</h2>
            <p>{name}</p>
            {name ==='Lucky'&&<Friend></Friend>}
        </div>
    );
};

export default Cousin;
import Cousin from "../Cousin/Cousin";

const Uncle = () => {
    return (
        <div>
            <h2>Uncle</h2>
            <section className="flex">
                <Cousin name={'Ariyan'}></Cousin>
                <Cousin name={'Arshiya'}></Cousin>
            </section>
        </div>
    );
};

export default Uncle;
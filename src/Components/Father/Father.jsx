import Brother from "../Brother/Brother";
import MySelf from "../Myself/MySelf";


const Father = () => {
    return (
        <div>
            <h2>Father</h2>
            <section className="flex">
                <MySelf></MySelf>
                <Brother></Brother>

            </section>
        </div>
    );
};

export default Father;
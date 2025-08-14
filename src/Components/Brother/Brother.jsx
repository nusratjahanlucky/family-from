import { useContext } from "react";
import { AssetContext, MoneyContext } from "../GrandFather/GrandFather";

const Brother = () => {
    const gift = useContext(AssetContext);
    const [money] = useContext(MoneyContext);
    return (
        <div>
            <h2>Brother</h2>
            <p>GrandFather:{money}</p>
            <p>gift:{gift}</p>
        </div>
    );
};

export default Brother;
export default function Skill(props) {

    const skill = props.skill;

    return (
        <div key={ skill.id } className="skillbox">
            <span className="skillcategory">
                <i className={ skill.category }></i>
            </span>
            <i className={ skill.icon }></i>
            <br />
            { skill.name }
        </div>
    );
};
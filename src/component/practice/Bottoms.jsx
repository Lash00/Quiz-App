function Bottom({ dispath, name, actionName, disabled }) {
  return (
    <button
      disabled={disabled}
      className="btn-ui"
      style={{
        marginTop: "10px",
        padding: "15px 25px",
        border: "none",
        borderRadius: "15px",
        fontSize: "2rem",
        fontWeight: "bolder",
      }}
      onClick={() => dispath({ type: `${actionName}` })}
    >
      {name}
    </button>
  );
}

export default Bottom;

import { useReducer } from "react";
import Bottom from "./Bottoms";

const initState = {
  initBalance: 500,
  isOpen: false,
  loan: 0,
};
function reducer(state, action) {
  const loanAmount = 5000;
  const depostAmount = 150;
  const withdrowAmount = 50;
  switch (action.type) {
    case "open":
      return { ...state, isOpen: true };
    case "deposit":
      return { ...state, initBalance: state.initBalance + depostAmount };
    case "withdrow":
      return { ...state, initBalance: state.initBalance - withdrowAmount };
    case "AddLoan":
      return { ...state, loan: state.loan + loanAmount };
    case "payLoan":
      return { ...state, loan: state.loan > 0 ? state.loan - loanAmount : 0 };
    case "close":
      return { ...initState };
    default:
      return "action doesnt exist ";
  }
}
function Bank() {
  const [{ initBalance, isOpen, loan }, dispatch] = useReducer(
    reducer,
    initState,
  );
  return (
    <div className="app">
      <h1>Usereducer Back count </h1>
      <h2>Ur Palance is : {initBalance}</h2>
      <h2>loan : {loan}</h2>
      <Bottom
        name="open Account"
        disabled={isOpen ? true : false}
        dispath={dispatch}
        actionName="open"
      />
      <Bottom
        name="Deposit 150"
        disabled={!isOpen ? true : false}
        dispath={dispatch}
        actionName="deposit"
      />
      <Bottom
        name="withdrow 50"
        disabled={!isOpen ? true : false}
        dispath={dispatch}
        actionName="withdrow"
      />
      <Bottom
        name="Request a loan of 5000"
        disabled={!isOpen ? true : false}
        dispath={dispatch}
        actionName="AddLoan"
      />
      <Bottom
        name="pay loan"
        disabled={!isOpen || loan === 0 ? true : false}
        dispath={dispatch}
        actionName="payLoan"
      />
      <Bottom
        name="close Account "
        disabled={!isOpen ? true : false}
        dispath={dispatch}
        actionName="close"
      />
    </div>
  );
}

export default Bank;

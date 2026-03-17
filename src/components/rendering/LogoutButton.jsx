import Button from '../ui/Button' ; 

const LogoutButton = (props) => {
    const logoutHandler = (setIsFalg) => {
        console.log(">>>> logoutHandler click"); 
        setIsFalg(false);
    };

    return (
        <div>
            <Button title="로그아웃" 
                    onClick={() => logoutHandler(props.isLogin) } />
        </div>
    );

}

export default LogoutButton ;
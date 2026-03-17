import {BrowserRouter, Routes, Route} from 'react-router-dom' ;

const ForcastApp = () => {

    return(
        <BrowserRouter>
            <Routes>
                <Route path='/'         element={ <ForcastPage /> } />
                <Route path='/list'    element={ <ForcastList /> } />

            </Routes>
        </BrowserRouter>
    );
}

export default ForcastApp;
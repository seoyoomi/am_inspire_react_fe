import { useNavigate } from "react-router-dom";
import styled from "styled-components";

const Wrapper = styled.div`
    width: calc(100% - 32px);
    padding: 16px;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: center;
    border: 1px solid grey;
    border-radius: 8px;
    cursor: pointer;
    background: white;
    :hover {
        background: lightgrey;
    }
`;

const TitleText = styled.p`
    font-size: 20px;
    font-weight: bold ;
`;

const BlogItem = ({blog}) => {

    const moveUrl = useNavigate();
    console.log(">>>> BlogItem : blog blogId" , blog.blogId ) ;  
    return(
        <Wrapper onClick={ () => {
            moveUrl(`/blog/read/${blog.blogId}`)
        }}>
            <TitleText>{blog.title}</TitleText>
        </Wrapper>
    );
}

export default BlogItem ; 
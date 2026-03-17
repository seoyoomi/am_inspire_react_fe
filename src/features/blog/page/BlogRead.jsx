import styled, { keyframes } from "styled-components";
import Button from "../../../components/ui/Button";
import { useNavigate, useParams } from "react-router-dom";
import TextInput from "../../../components/ui/TextInput";
import BlogCommentList from "../list/BlogCommentList";
import { useEffect, useState } from "react";
import api from "../../../api/axios";

const Wrapper = styled.div`
    padding: 16px;
    width: calc(100% - 32px);
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
`;

const Container = styled.div`
    width: 100%;
    max-width: 720px;

    & > * {
        :not(:last-child) {
            margin-bottom: 16px;
        }
    }
`;

const PostContainer = styled.div`
    padding: 8px 16px;
    border: 1px solid grey;
    border-radius: 8px;
`;

const TitleText = styled.p`
    font-size: 28px;
    font-weight: 500;
`;

const ContentText = styled.p`
    font-size: 20px;
    line-height: 32px;
    white-space: pre-wrap;
`;

const CommentLabel = styled.p`
    font-size: 16px;
    font-weight: 500;
`;

const spin = keyframes`
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
`;

const Spinner = styled.div`
  border: 6px solid #f3f3f3;
  border-top: 6px solid #3498db;
  border-radius: 50%;
  width: 48px;
  height: 48px;
  animation: ${spin} 1s linear infinite;
  margin: 100px auto;
`;

const WelcomeMessage = styled.div`
    font-size: 18px;
    font-weight: bold;
    margin-bottom: 16px;
    color: #333;
`;


const BlogRead = () => {
    // url에서 전달되는 파라미터를 전달 받을 수 있는 hook(useParams) 
    const {blogId} = useParams();
    console.log(">>>> blog read load event params : " , blogId); 

    const [blog, setBlog] = useState({}); 
    const [comments, setComments] = useState([]); 
    const [comment , setComment]  = useState('');

    // token 정보 가져오기
    const email = localStorage.getItem("token");
    console.log(">>>> BlogRead token email : " , email ) ; 
    const at    = localStorage.getItem("access_token");
    console.log(">>>> BlogRead token access : " , at ) ; 

    const getBlog = async () => {
        /*
        api get() 데이터를 가져온 후 해당 데이터를 state 상태로~~
        - queryString : http://ip:port/blogs?id=xxxx
        
            api.get(`/blogs?id=${id}`)
            api.get(`/blogs` , {
                params : {
                    id : id
                }
            })
        
        query statement : select * from table where id = ?         
        - path variable : http://ip:port/blogs/xxxxxxxx
            api.get(`/blogs/${id}`)

        - embed 이용해서 특정블로그의 comments 함께 가져와 본다면?
            api.get(`/blogs/${id}?_embed=comments`)

        */
        // json-server version 
        // await api.get(`/blogs/${id}`)
        
        // await api.get(`/blogs/${id}?_embed=comments`)
        //     .then( (response) => {
        //         console.log(">>>> BlogRead event getBlog response : " , response);
        //         console.log(response.data); 
        //         setBlog({
        //             id : response.data.id,
        //             title : response.data.title,
        //             content : response.data.content
        //         }) ;   
        //         setComments(response.data.comments) ; 
        //     })
        //     .catch( (err) => {
        //         console.log(">>>> BlogRead event getBlog err : " , err); 
        //     });

        // spring version 
        await api.get(`/blogs/read/${blogId}`, {
                headers: {Authorization: at ? at : "" }
            })
            .then( (response) => {
                console.log(">>>> BlogRead event getBlog response : " , response);
                console.log(response.data); 
                setBlog({
                    id : response.data.blogId,
                    title : response.data.title,
                    content : response.data.content
                }) ;   
                setComments(response.data.comments) ; 
            })
            .catch( (err) => {
                console.log(">>>> BlogRead event getBlog err : " , err); 
            });
    };

    useEffect(() => {
        getBlog();
    }, []); 
    
    const moveUrl = useNavigate();


    // 댓글입력 핸들러
    /*
    Quiz)
    - 전달받은 인자를 axios를 이용해서 json-server : comments 등록하고
    - 메인페이지로 이동이 아닌
    - 현재 화면에서 comments 갱신하여 바로 렌더링되도록 한다면?
    */
    const commentHandler = async (blogId, content) => {
        console.log(">>>> commentHandler click : ", blogId, content);  
        
        // json-server version
        // await api.post('/comments' , {
        //     id      : Date.now() , 
        //     content : content,
        //     blogId  :  blogId 
        // })
        // .then( (response) => {
        //     console.log(">>>> then : " , response);
            
        //     // 부분 리렌더링을 위한 기본패턴(배열)
        //     // if(response.status === 201) {
        //     //     const newComment = response.data[response.data.length - 1] ; 
        //     //     setComments( (ary) => {
        //     //         return[...ary , newComment] ;
        //     //     })
        //     //     setComment('');
        //     // }

        //     // 부분 리렌더링을 위한 기본패턴(객체)
        //     if(response.status === 201) {
        //         const newComment = response.data ;
        //         setComments( (ary) => {
        //             return[...ary , newComment] ;
        //         })
        //         setComment('');
        //     }

        // })
        // .catch( (err) => {
        //     console.log(">>>> catch : " , err);
        // })

        await api.post('/blogs/comments/write' , {
            content : content,
            blogId  :  blogId 
        })
        .then( (response) => {
            console.log(">>>> then : " , response);
            
            // 부분 리렌더링을 위한 기본패턴(배열)
            // if(response.status === 201) {
            //     const newComment = response.data[response.data.length - 1] ; 
            //     setComments( (ary) => {
            //         return[...ary , newComment] ;
            //     })
            //     setComment('');
            // }

            // 부분 리렌더링을 위한 기본패턴(객체)
            if(response.status === 201) {
                // const newComment = response.data ;
                // setComments( (ary) => {
                //     return[...ary , newComment] ;
                // })
                console.log("comments - " , response.data);
                setComments(response.data);
                setComment('');
            }

        })
        .catch( (err) => {
            console.log(">>>> catch : " , err);
        })
    };


    // 댓글삭제 핸들러
    /*
    Quiz)
    - 전달받은 식별값을 이용해서 해당 댓글을 삭제하고 
    - axios - delete 
    - 댓글UI 부분만 리렌더링한다면? 
    */
    const commentDeleteHandler = async (id) => {
        console.log(">>>> commentDeleteHandler click : ", id);   
        await api.delete(`/comments/${id}`)
        .then( (response) => {
            console.log(">>>> then : " , response);
            if (response.status === 200) { 
                setComments(comments.filter((c) => c.id !== id)); 
            }
        })
        .catch( (err) => {
            console.log(">>>> catch : " , err);
        })
    }

    return (
        <Wrapper>

            { !blog.id && <Spinner />}
            { blog.id && 
            <Container>
                
                {email && <WelcomeMessage>{email}님 환영합니다!!</WelcomeMessage>}
                

                <Button title="메인페이지"
                        onClick={ () => {
                            moveUrl('/blog/index') ;
                        }}/>

                <PostContainer>
                    <TitleText>{blog.title}</TitleText>
                    <ContentText>{blog.content}</ContentText>
                </PostContainer>

                {/* 블로그 댓글 설계  */}
                <CommentLabel>작성된 댓글</CommentLabel>
                <BlogCommentList    comments={comments || [] } 
                                    commentHandler={commentDeleteHandler}/>

                <TextInput  height={14}
                            value={comment}
                            changeHandler={ (e) => {
                                setComment(e.target.value);
                            }} />

                <Button title="댓글 작성"
                        onClick={ () => commentHandler(blog.id, comment) }/>

            </Container>
            }
        </Wrapper>
    );
}

export default BlogRead ; 
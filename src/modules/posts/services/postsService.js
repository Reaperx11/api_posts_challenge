
import postsRepository from "../repositories/postsRepository.js"

const postsService = {
	getPosts: () =>   postsRepository.getPosts(),
    createPost : (data) => { 
        
        
        return postsRepository.createPost(data);
    },
    deletePost: (id) => postsRepository.deletePost(id)
};


export default postsService;
import { useMutation, useQuery } from "@tanstack/react-query";
import { generatePost, getPersonas, getPostById, refineTone } from "../axios";

export const useGetPersonaQuery = () => {
    return useQuery({
        queryKey: ["personas"],
        queryFn: () => getPersonas()
    });
};

export const useGeneratePostMutation = () => {
    return useMutation({
        mutationFn: generatePost,
    });
};



// Posts
export const useGetPostByIdQuery = (id: string) => {
    return useQuery({
        queryKey: ["post", id],
        queryFn: () => getPostById(id)
    });
}


// AI
export const useRefineMutation = () => {
    return useMutation({
        mutationFn: refineTone,
    });
}

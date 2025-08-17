// Client-side function for static export
// Note: Server Actions are not supported with static export

export function generateBlogPostIdeasClient(input: { topic: string }) {
    // Validate input
    if (!input.topic || input.topic.length < 10) {
        return { error: 'Invalid input. Please provide a more detailed topic.' };
    }

    try {
        // Mock response for static export
        const mockIdeas = [
            "Youth Empowerment Through Cultural Arts",
            "Sustainable Agriculture Practices for Young Farmers",
            "Building Community Through Cultural Exchange",
            "Digital Skills for Modern Youth Development",
            "Preserving Traditional Arts in the Digital Age"
        ];
        
        return { ideas: mockIdeas };
    } catch (error) {
        console.error('Error generating blog post ideas:', error);
        return { error: 'An unexpected error occurred. Please try again later.' };
    }
}

// Keep the server action for development (will be tree-shaken in production)
export async function generateBlogPostIdeasAction(input: { topic: string }) {
    // This function won't be used in static export
    return generateBlogPostIdeasClient(input);
}

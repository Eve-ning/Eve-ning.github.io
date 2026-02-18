const fs = require('fs');
const path = require('path');

/**
 * Generates blog post IDs from markdown files in public/blog/
 * Run this during build to auto-discover blog posts
 */
function generateBlogPostIds() {
    const blogDir = path.join(__dirname, '../public/blog');

    try {
        const files = fs.readdirSync(blogDir);
        const postIds = files
            .filter(file => file.endsWith('.md'))
            .map(file => file.replace('.md', ''))
            .sort();

        const outputPath = path.join(__dirname, '../src/data/blog-posts.json');
        fs.writeFileSync(outputPath, JSON.stringify(postIds, null, 2));

        console.log(`✅ Generated ${postIds.length} blog post IDs:`, postIds);
        return postIds;
    } catch (error) {
        console.error('❌ Failed to generate blog post IDs:', error);
        return [];
    }
}

if (require.main === module) {
    generateBlogPostIds();
}

module.exports = { generateBlogPostIds };

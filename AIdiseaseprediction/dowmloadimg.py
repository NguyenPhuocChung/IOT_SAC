from icrawler.builtin import GoogleImageCrawler
import os

def download_images(query, output_directory, max_images, step=50):
    """
    Tải ảnh từ Google Images theo từng bước nhỏ để tránh bị chặn.
    """
    if not os.path.exists(output_directory):
        os.makedirs(output_directory)

    google_crawler = GoogleImageCrawler(storage={'root_dir': output_directory})
    for start in range(0, max_images, step):
        google_crawler.crawl(
            keyword=query,
            max_num=min(step, max_images - start),
            offset=start,
            filters={'type': 'photo'},  # Chỉ tải ảnh thật
        )

# Danh sách từ khóa tìm kiếm
queries = [
    "healthy whiteleg shrimp",
    "red body disease shrimp",
    "shrimp with white feces disease aquaculture",
    "white spot disease shrimp farm"
]

# Tải ảnh với từng từ khóa
for query in queries:
    output_dir = f"dataset/{query.replace(' ', '_')}"  # Tạo thư mục cho mỗi từ khóa
    download_images(query, output_dir, max_images=500)

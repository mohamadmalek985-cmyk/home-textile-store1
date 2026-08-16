<?php
// Get product ID from query string
$productId = isset($_GET['id']) ? $_GET['id'] : '';

// Fallbacks
$title = "Home Textile Online";
$desc = "متجر متخصص في بيع أجود أنواع شراشف الأسرة والمفروشات الفاخرة بأفضل الأسعار";
$image = "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=800&q=80";

// Firebase url
$firebaseUrl = "https://home-23862-default-rtdb.asia-southeast1.firebasedatabase.app/hto_products.json";

$context = stream_context_create([
    "http" => [
        "timeout" => 3 // 3 seconds timeout
    ]
]);

$response = @file_get_contents($firebaseUrl, false, $context);
if ($response) {
    $products = json_decode($response, true);
    if (is_array($products)) {
        foreach ($products as $product) {
            if (isset($product['id']) && $product['id'] === $productId) {
                $title = isset($product['title']) ? $product['title'] : $title;
                $desc = isset($product['desc']) ? $product['desc'] : $desc;
                $image = isset($product['image']) ? $product['image'] : $image;
                break;
            }
        }
    }
}

// Clean image URL if it's relative
if ($image && !preg_match("~^(?:f|ht)tps?://~i", $image)) {
    // Determine site URL dynamically
    $protocol = isset($_SERVER['HTTPS']) && $_SERVER['HTTPS'] === 'on' ? 'https' : 'http';
    $host = $_SERVER['HTTP_HOST'];
    // Get directory path of current script
    $dir = dirname($_SERVER['SCRIPT_NAME']);
    $dir = $dir === '/' || $dir === '\\' ? '' : $dir;
    $image = $protocol . "://" . $host . $dir . "/" . ltrim($image, '/');
}
?>
<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
    <meta charset="UTF-8">
    <title><?php echo htmlspecialchars($title); ?></title>
    <meta name="description" content="<?php echo htmlspecialchars($desc); ?>">
    
    <!-- Open Graph Meta Tags for Facebook/Social Sharing -->
    <meta property="og:title" content="<?php echo htmlspecialchars($title); ?>">
    <meta property="og:description" content="<?php echo htmlspecialchars($desc); ?>">
    <meta property="og:image" content="<?php echo htmlspecialchars($image); ?>">
    <meta property="og:url" content="https://<?php echo $_SERVER['HTTP_HOST'] . $_SERVER['REQUEST_URI']; ?>">
    <meta property="og:type" content="product">
    <meta property="og:site_name" content="Home Textile Online">
    
    <!-- Twitter Card Meta Tags -->
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="<?php echo htmlspecialchars($title); ?>">
    <meta name="twitter:description" content="<?php echo htmlspecialchars($desc); ?>">
    <meta name="twitter:image" content="<?php echo htmlspecialchars($image); ?>">
    
    <!-- Automatic redirect for real users who land on this crawler url directly -->
    <meta http-equiv="refresh" content="0; url=product.html?id=<?php echo urlencode($productId); ?>">
</head>
<body>
    <p>جاري تحويلك إلى صفحة المنتج... إذا لم يتم تحويلك تلقائياً، <a href="product.html?id=<?php echo urlencode($productId); ?>">اضغط هنا</a>.</p>
    <script>
        window.location.href = "product.html?id=" + encodeURIComponent(<?php echo json_encode($productId); ?>);
    </script>
</body>
</html>

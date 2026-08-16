function Escape-Html($str) {
    if ($null -eq $str) { return "" }
    return $str.Replace("&", "&amp;").Replace("<", "&lt;").Replace(">", "&gt;").Replace('"', "&quot;").Replace("'", "&#039;")
}

$content = Get-Content -Raw -Path "script.js" -Encoding UTF8
if ($content -match 'const defaultProducts = (\[[\s\S]*?\]);') {
    $jsArray = $Matches[1]
    
    # Convert keys to double quoted JSON keys safely
    $json = $jsArray -replace '\b(id|title|category|color|price|oldPrice|discount|code|desc|image|images)\s*:', '"$1":'
    
    # Remove trailing commas before closing brackets or braces to make it valid JSON
    $json = $json -replace ',\s*([\]\}])', '$1'
    
    $products = $json | ConvertFrom-Json
    
    if (-not (Test-Path "products")) {
        New-Item -ItemType Directory -Path "products" | Out-Null
    }
    
    $template = Get-Content -Raw -Path "product.html" -Encoding UTF8
    
    foreach ($prod in $products) {
        $html = $template
        
        $title = $prod.title
        $desc = $prod.desc
        $image = $prod.image
        
        if ($image -and -not ($image -match '^https?://')) {
            $image = "https://idyllic-cajeta-a491b6.netlify.app/" + $image.TrimStart('/')
        }
        
        $escapedTitle = Escape-Html $title
        $escapedDesc = Escape-Html $desc
        $escapedImage = Escape-Html $image
        $escapedUrl = Escape-Html ("https://idyllic-cajeta-a491b6.netlify.app/product.html?id=" + $prod.id)
        
        $html = $html.Replace('<meta property="og:title" content="تفاصيل المنتج | Home Textile Online">', "<meta property=`"og:title`" content=`"$escapedTitle`">")
        $html = $html.Replace('<meta property="og:description" content="تفاصيل المنتج - Home Textile Online">', "<meta property=`"og:description`" content=`"$escapedDesc`">")
        $html = $html.Replace('<meta property="og:image" content="https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=800&q=80">', "<meta property=`"og:image`" content=`"$escapedImage`">")
        $html = $html.Replace('<meta property="og:url" content="">', "<meta property=`"og:url`" content=`"$escapedUrl`">")
        
        $html = $html.Replace('<meta name="twitter:title" content="تفاصيل المنتج | Home Textile Online">', "<meta name=`"twitter:title`" content=`"$escapedTitle`">")
        $html = $html.Replace('<meta name="twitter:description" content="تفاصيل المنتج - Home Textile Online">', "<meta name=`"twitter:description`" content=`"$escapedDesc`">")
        $html = $html.Replace('<meta name="twitter:image" content="https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=800&q=80">', "<meta name=`"twitter:image`" content=`"$escapedImage`">")
        
        $path = "products\" + $prod.id + ".html"
        Set-Content -Path $path -Value $html -Encoding utf8
        Write-Output "Generated $path"
    }
    
    # Generate _redirects
    Set-Content -Path "_redirects" -Value "/product.html  id=:id  /products/:id.html  200" -Encoding ascii
    Write-Output "Generated _redirects file"
} else {
    Write-Error "Could not find defaultProducts in script.js"
}

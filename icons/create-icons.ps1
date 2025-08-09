# PowerShell script to create simple PNG icons
Add-Type -AssemblyName System.Drawing

function Create-Icon($size, $filename) {
    $bitmap = New-Object System.Drawing.Bitmap($size, $size)
    $graphics = [System.Drawing.Graphics]::FromImage($bitmap)
    
    # Fill background
    $greenBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(76, 175, 80))
    $graphics.FillRectangle($greenBrush, 0, 0, $size, $size)
    
    # Draw border
    $blackPen = New-Object System.Drawing.Pen([System.Drawing.Color]::Black, [Math]::Max(1, $size/16))
    $graphics.DrawRectangle($blackPen, 0, 0, $size-1, $size-1)
    
    # Draw tree structure
    $whiteBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::White)
    $whitePen = New-Object System.Drawing.Pen([System.Drawing.Color]::White, [Math]::Max(1, $size/32))
    
    $nodeSize = [Math]::Max(2, $size/8)
    
    # Root node
    $graphics.FillRectangle($whiteBrush, $size/2 - $nodeSize/2, $size/8, $nodeSize, $nodeSize/2)
    
    # Second level
    $graphics.FillRectangle($whiteBrush, $size/4 - $nodeSize/3, $size/2.5, $nodeSize/1.5, $nodeSize/2)
    $graphics.FillRectangle($whiteBrush, 3*$size/4 - $nodeSize/3, $size/2.5, $nodeSize/1.5, $nodeSize/2)
    
    # Third level
    $graphics.FillRectangle($whiteBrush, $size/6, 3*$size/4, $nodeSize/2, $nodeSize/3)
    $graphics.FillRectangle($whiteBrush, $size/3, 3*$size/4, $nodeSize/2, $nodeSize/3)
    $graphics.FillRectangle($whiteBrush, 2*$size/3, 3*$size/4, $nodeSize/2, $nodeSize/3)
    $graphics.FillRectangle($whiteBrush, 5*$size/6, 3*$size/4, $nodeSize/2, $nodeSize/3)
    
    # Connection lines
    $graphics.DrawLine($whitePen, $size/2, $size/8 + $nodeSize/2, $size/2, $size/2.5)
    $graphics.DrawLine($whitePen, $size/4, $size/2.5, 3*$size/4, $size/2.5)
    $graphics.DrawLine($whitePen, $size/4, $size/2.5 + $nodeSize/2, $size/4, 3*$size/4)
    $graphics.DrawLine($whitePen, 3*$size/4, $size/2.5 + $nodeSize/2, 3*$size/4, 3*$size/4)
    
    $bitmap.Save($filename, [System.Drawing.Imaging.ImageFormat]::Png)
    $graphics.Dispose()
    $bitmap.Dispose()
}

Create-Icon 16 "icon16.png"
Create-Icon 48 "icon48.png"
Create-Icon 128 "icon128.png"

Write-Host "Icons created successfully!"

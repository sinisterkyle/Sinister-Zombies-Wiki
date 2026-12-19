param($mods)
$z=[IO.Compression.ZipFile]::OpenRead((Get-ChildItem $mods -Filter 'sinisterarmory*.jar')[0].FullName)
$b=[IO.Compression.ZipArchive]::new(($z.Entries|Where-Object Name -like '*.zip')[0].Open())
$t=[IO.Compression.ZipFile]::OpenRead((Get-ChildItem $mods -Filter 'tacz*.jar')[0].FullName)
$dir=New-Item -Force -ItemType Directory docs/assets/guns3d
foreach($g in (Get-Content data/tacz.json -Raw|ConvertFrom-Json).guns){
$id=$g.id
$pack=$t;$prefix='assets/tacz/custom/tacz_default_gun/'
if($id.StartsWith('sinisterarmory_')){$pack=$b;$prefix=''}
$n=$id -replace '^sinisterarmory_',''
$e=$pack.Entries|Where-Object Name -eq "${n}_display.json"|Select-Object -First 1
if(!$e){"missing $id";continue}
$d=[IO.StreamReader]::new($e.Open()).ReadToEnd()|ConvertFrom-Json
$model=$pack.GetEntry($prefix+'assets/'+$d.model.Replace(':','/geo_models/')+'.json')
$tex=$pack.GetEntry($prefix+'assets/'+$d.texture.Replace(':','/textures/')+'.png')
if(!$model -or !$tex){"missing $id $($d.model) $($d.texture)";continue}
[IO.Compression.ZipFileExtensions]::ExtractToFile($tex,"$dir/$id.png",$true)
[IO.Compression.ZipFileExtensions]::ExtractToFile($model,"$dir/$id.json",$true)
}
node -e "let fs=require('fs'),dir='docs/assets/guns3d/';for(let file of fs.readdirSync(dir).filter(x=>x.endsWith('.json'))){let g=JSON.parse(fs.readFileSync(dir+file));if(g['minecraft:geometry'])fs.writeFileSync(dir+file,JSON.stringify(g['minecraft:geometry'][0]))}"

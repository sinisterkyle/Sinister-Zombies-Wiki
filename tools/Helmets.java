import java.util.*;
import java.util.zip.*;
import java.awt.image.*;
import javax.imageio.ImageIO;
import java.io.*;
import com.google.gson.*;
public class Helmets {
 static ZipFile jar;
 static String ns;
 static File out;
 static double n(JsonArray a,int i){return a.get(i).getAsDouble();}
 static BufferedImage texture(String file)throws Exception{
   return ImageIO.read(jar.getInputStream(jar.getEntry("assets/"+ns+"/textures/"+file+".png")));
 }
 static void save(String name,BufferedImage img)throws Exception{
   for(int i=0;i<32;i++)for(int j=0;j<32;j++)if(img.getRGB(i,j)>>>24>0){
     ImageIO.write(img,"png",new File(out,ns+"--"+name+".png"));return;
   }
   throw new Exception("empty "+name);
 }
 static void project(String name,String model,String tex)throws Exception{
   var entry=jar.getEntry("assets/"+ns+"/geo/"+model+".geo.json");
   if(entry==null){System.out.println("skip "+name);return;}
   var geo=JsonParser.parseReader(new InputStreamReader(jar.getInputStream(entry))).getAsJsonObject().getAsJsonArray("minecraft:geometry").get(0).getAsJsonObject();
   var img=texture(tex);
   var result=new BufferedImage(32,32,BufferedImage.TYPE_INT_ARGB);
   var g=result.createGraphics();
   var faces=new TreeMap<Double,List<int[]>>(Comparator.reverseOrder());
   double k=(double)img.getWidth()/geo.getAsJsonObject("description").get("texture_width").getAsInt();
   for(var b:geo.getAsJsonArray("bones")){
     var bone=b.getAsJsonObject();
     if(!bone.get("name").getAsString().equals("armorHead")||!bone.has("cubes"))continue;
     for(var c:bone.getAsJsonArray("cubes")){
       var cube=c.getAsJsonObject();var o=cube.getAsJsonArray("origin");var s=cube.getAsJsonArray("size");
       double p=cube.has("inflate")?cube.get("inflate").getAsDouble():0,z=n(o,2)-p;
       if(z> -3.8)continue;
       var uv=cube.get("uv");double u,v,w,h;
       if(uv.isJsonArray()){
         w=n(s,0);h=n(s,1);u=n(uv.getAsJsonArray(),0)+n(s,2);v=n(uv.getAsJsonArray(),1)+n(s,2);
       }else{
         var f=uv.getAsJsonObject().getAsJsonObject("north");if(f==null)continue;
         var a=f.getAsJsonArray("uv");var d=f.getAsJsonArray("uv_size");
         u=n(a,0);v=n(a,1);w=n(d,0);h=n(d,1);
       }
       var r=Arrays.stream(new double[]{16+(n(o,0)-p)*3.2,16+(28-n(o,1)-n(s,1)-p)*3.2,16+(n(o,0)+n(s,0)+p)*3.2,16+(28-n(o,1)+p)*3.2,u*k,v*k,(u+w)*k,(v+h)*k}).mapToInt(x->(int)Math.round(x)).toArray();
       faces.computeIfAbsent(z,q->new ArrayList<>()).add(r);
     }
   }
   for(var layer:faces.values())for(var r:layer)g.drawImage(img,r[0],r[1],r[2],r[3],r[4],r[5],r[6],r[7],null);
   g.dispose();save(name,result);
 }
 public static void main(String[] args)throws Exception{
   out=new File("docs/assets/helmets");out.mkdirs();
   ns="sinisterarmory";jar=new ZipFile(args[0]);
   for(var file:new File("docs/assets/icons/"+ns).list())if(file.endsWith("_helmet.png")){
     String key=file.replace("_helmet.png","");project(key+"_helmet","armor/"+key,"armor/"+key);
   }
   ns="marbledsarsenal";jar=new ZipFile(args[1]);
   for(var file:new File("docs/assets/icons/"+ns).list()){
     String key=file.replace(".png","");
     if(!key.matches(".*_(helmet|beret|gas_mask)")||key.contains("filter"))continue;
     String tex=key.replace("_gas_mask","").replace("_armor_helmet","_armor");
     String model=tex.replaceFirst("^(medical_)?(olive_|black_|red_|white_|desert_|winter_)?","").replaceFirst("^un_(?!combat)","");
     try{project(key,model,"armor/"+tex);}catch(Exception e){System.out.println(key+" "+e);}
   }
   ns="bankaimc";jar=new ZipFile(args[3]);
   // OutfitModels.createHat uses separate 9x5 crown and 14x1 brim faces.
   var hat=texture("models/armor/urahara_hat");
   var overlay=new BufferedImage(32,32,BufferedImage.TYPE_INT_ARGB);
   var brush=overlay.createGraphics();
   brush.drawImage(hat,5,3,27,15,9,41,18,46,null);
   brush.drawImage(hat,0,14,32,16,14,60,28,61,null);
   brush.dispose();save("urahara_hat",overlay);
   ns="minecraft";jar=new ZipFile(args[2]);
   for(String key:"iron diamond gold leather turtle netherite chainmail".split(" ")){
     var src=texture("models/armor/"+key+"_layer_1");
     var dst=new BufferedImage(32,32,BufferedImage.TYPE_INT_ARGB);
     var g=dst.createGraphics();g.drawImage(src,1,1,31,31,8,8,16,16,null);g.dispose();
     save((key.equals("gold")?"golden":key)+"_helmet",dst);
   }
 }
}

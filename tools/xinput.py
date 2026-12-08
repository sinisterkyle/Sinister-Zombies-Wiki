import sys, time
from Xlib import display, X, XK
from Xlib.ext import xtest
from PIL import Image
d = display.Display(':99'); root = d.screen().root
def shot(path):
    g = root.get_geometry(); raw = root.get_image(0,0,g.width,g.height,X.ZPixmap,0xffffffff)
    Image.frombytes('RGB',(g.width,g.height),raw.data,'raw','BGRX').save(path)
SHIFT = {'/':False,'_':True,':':True,'"':True,'~':True,'{':True,'}':True,'@':True,'!':True,'<':True,'>':True,'?':True,'|':True,'(':True,')':True,'*':True,'+':True,'#':True,'^':True,'&':True,'%':True,'$':True}
NAMES = {' ':'space','/':'slash','_':'underscore','.':'period',':':'colon','-':'minus','"':'quotedbl','~':'asciitilde','{':'braceleft','}':'braceright','[':'bracketleft',']':'bracketright',',':'comma','=':'equal','@':'at','!':'exclam','\n':'Return','<':'less','>':'greater','?':'question','\'':'apostrophe','(':'parenleft',')':'parenright','*':'asterisk','+':'plus','#':'numbersign','|':'bar','^':'asciicircum','&':'ampersand','%':'percent','$':'dollar',';':'semicolon'}
def key(name, shift=False):
    kc = d.keysym_to_keycode(XK.string_to_keysym(name)); sk = d.keysym_to_keycode(XK.string_to_keysym('Shift_L'))
    if shift: xtest.fake_input(d, X.KeyPress, sk)
    xtest.fake_input(d, X.KeyPress, kc); d.sync(); time.sleep(0.03)
    xtest.fake_input(d, X.KeyRelease, kc)
    if shift: xtest.fake_input(d, X.KeyRelease, sk)
    d.sync(); time.sleep(0.03)
def typ(s):
    for ch in s:
        if ch.isupper(): key(ch, True)
        elif ch in NAMES: key(NAMES[ch], SHIFT.get(ch,False))
        else: key(ch)
def click(x,y,btn=1):
    xtest.fake_input(d, X.MotionNotify, x=x, y=y); d.sync(); time.sleep(0.1)
    xtest.fake_input(d, X.ButtonPress, btn); d.sync(); time.sleep(0.05); xtest.fake_input(d, X.ButtonRelease, btn); d.sync()
def cmd(c):
    key('t'); time.sleep(0.6); typ(c); time.sleep(0.2); key('Return'); time.sleep(0.5)
if __name__ == '__main__':
    op = sys.argv[1]
    if op == 'shot': shot(sys.argv[2])
    elif op == 'cmd':
        for c in sys.argv[2:]: cmd(c)
    elif op == 'key': key(sys.argv[2], len(sys.argv)>3)
    elif op == 'type': typ(sys.argv[2])
    elif op == 'click': click(int(sys.argv[2]), int(sys.argv[3]))

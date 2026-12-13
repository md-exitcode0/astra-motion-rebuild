"""One-time builds from the open fonts, Material Symbols and official product icons.
The resulting files are bundled; a normal render needs no asset downloads.
"""
from pathlib import Path
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont
from fontTools.pens.recordingPen import RecordingPen
from fontTools.svgLib.path import parse_path
from fontTools.pens.svgPathPen import SVGPathPen
import shutil,os,json,xml.etree.ElementTree as ET
import cv2, numpy as np
from PIL import Image
D=Path(os.environ['STUDIO_WORK']); A=Path(__file__).resolve().parent/'assets';N=D/'node_modules'
F=A/'type';I=A/'icons';B=A/'brands'
for folder in (F,I,B):folder.mkdir(parents=True,exist_ok=True)

def font(family,file,alias,axes=None):
    folder=N/family
    f=TTFont(folder/'files'/file)
    if axes: f=instantiateVariableFont(f,{a.axisTag:axes.get(a.axisTag,a.defaultValue) for a in f['fvar'].axes})
    # Separate registered instances avoid platform-dependent weight interpolation.
    f.flavor=None; f.save(str(F/(alias+'.ttf')))
    shutil.copy2(folder/'LICENSE',F/(folder.name+'-LICENSE.txt'))

for w in (400,450,500,600,700):font('@fontsource-variable/google-sans','google-sans-latin-full-normal.woff2',f'GS{w}',{'wght':w})
for w,opt in [(400,18),(400,60),(480,60),(500,96)]:font('@fontsource-variable/google-sans-flex','google-sans-flex-latin-full-normal.woff2',f'GF{w}-{opt}',{'wght':w,'opsz':opt})
for family,weight,style,alias in [('roboto-mono',500,'normal','Mono'),('barlow-condensed',800,'italic','Racer'),('roboto',400,'normal','System'),('roboto',500,'normal','Medium')]:font('@fontsource/'+family,f'{family}-latin-{weight}-{style}.woff2',alias)

mat=N/'@material-symbols/svg-400';shutil.copy2(mat/'LICENSE',I/'LICENSE.txt');paths={}
for name in '''bug_report near_me-fill navigation-fill assistant_navigation-fill cloud_sync check_box check_box_outline_blank link language tune arrow_back arrow_forward refresh close add remove more_vert more_horiz star star-fill search check arrow_selector_tool-fill keyboard_return keyboard_command_key mic mic-fill add_circle open_in_new lock lock-fill public notes person flash_on settings history expand_content open_in_full fit_screen download upload_file visibility visibility_off restaurant restaurant_menu rocket_launch rocket_launch-fill keyboard_arrow_right chevron_right chevron_left keyboard_arrow_down keyboard_arrow_up content_copy cached play_arrow-fill play_circle pause check_circle check_circle-fill apps folder folder_open insert_drive_file attach_money image timer near_me chat new_window web computer desktop_windows verified_user arrow_outward arrow_upward alternate_email share link_off ios_share edit edit_square push_pin bookmark open_in_browser devices deployed_code widgets auto_awesome auto_awesome-fill file_copy print format_bold format_italic format_underlined undo redo format_align_left grid_on schedule filter_list add_box arrow_drop_down-fill expand_more border_all format_color_fill format_color_text drag_indicator format_list_bulleted zoom_in visibility arrow_drop_down cloud_upload upload attach_file send send-fill check_small filter_alt crop_free science add_photo_alternate science-fill blur_on progress_activity cloud_done done_all palette add_to_photos photo_library swap_horiz shuffle account_circle videocam code saved_search shield info table_rows lock_open mouse dual_screen draw route bolt local_shipping travel_explore network_check content_cut folder_shared picture_as_pdf language storage view_sidebar search_off electric_bolt file_download share_windows casino casino-fill wand_stars hotel_class star_shine fork_spoon table book frame_source smart_toy center_focus_weak zoom_out_map brightness_7 open_with home_pin menu_book hub digital_wellbeing psychology upload_2 speed flag sports_motorsports sports_score flag-fill input license file_open sticky_note_2 package_2 exit_to_app shield_lock camera save description expand_all format_color_reset local_dining storefront wifi pin_drop prompt_suggestion keyboard_arrow_left sell pinboard dashboard language close_small grid_view link settings_applications fork_right account_balance_wallet password content_paste attach_money'''.split():
    p=mat/'rounded'/(name+'.svg')
    if not p.exists():print('No icon:',name);continue
    svg=ET.parse(p).getroot();paths[name]=' '.join(n.attrib['d'] for n in svg if 'd' in n.attrib)
# Separate the chain icon at its own closed subpaths for the f69 snap.
pen=RecordingPen();parse_path(paths['link'],pen);parts=[];p=SVGPathPen(None)
for op,args in pen.value:
    getattr(p,op)(*args)
    if op=='closePath':parts.append(p.getCommands());p=SVGPathPen(None)
assert len(parts)==3
for i,part in enumerate(parts):paths[f'link{i}']=part
(I/'symbols.json').write_text(json.dumps(paths,indent=1))
P=D/'probes/icons';source=json.loads((P/'sources.json').read_text());manifest={}
for k in ['sheets','gmail','drive','tasks','keep','meet','slides','forms','gemini','studio']:
    file=('studio512' if k=='studio' else k+'_2026')+'.png';img=Image.open(P/file).convert('RGBA');manifest[k]=source[file]
    img=img.crop(img.getbbox());img.save(B/(k+'.png'),optimize=True)
    if k=='studio':
        data=np.array(img);n,labels=cv2.connectedComponents((data[:,:,3]>0).astype('uint8'));assert n==3
        for i in (1,2):
            out=data.copy();out[labels!=i]=0;Image.fromarray(out).save(B/f'studio{i}.png')
(B/'sources.json').write_text(json.dumps(manifest,indent=2)+'\n')
print('Prepared',len(paths),'UI paths and',len(manifest),'official product marks')

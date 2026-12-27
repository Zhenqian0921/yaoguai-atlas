const atlas = [
['杨奇 · Yang Qi','黑神话：悟空 / 早期定调','原作参照','场景 造像','水中小殿的红墙在灰白山影间留下一道倒影。','https://yangqi917.artstation.com/projects/xJmLAX','https://news.zhibo8.com/other/2024-10-02/66fcf4ff1bc61native.htm','转载图集'],
['Fenghua Zhong','西游记 / 黄眉大仙、白骨夫人','同题异画','角色 志怪','黄眉宽坐，白骨夫人立于山石之间。','https://fenghuazhong.artstation.com/albums/8532286','https://fenghuazhong.artstation.com/projects','更多画作'],
['冯伟 · Feng Wei','西游记 / 杏仙','同题异画','角色 志怪','杏仙的衣纹与枝干交叠，面部留白。','https://www.artstation.com/artwork/zx5582'],
['Zhu Weiwei','观音禅院 / 大殿室内陈设及物件','黑神话 · 陈设','场景 器物','香炉、拴马桩与井亭的结构细节。','https://zoowayway.artstation.com/projects/3dbEem'],
['Yilin Dong','雷音寺 / 山门与围墙','黑神话 · 概念','场景 造像','正立面与构件分解图并列。','https://www.artstation.com/artwork/0l48J5','https://www.artstation.com/artwork/bgl3Ad','看围墙'],
['胡睿','中国奇谭 / 鹅鹅鹅','动画导演','角色 志怪','水墨山形间，朱红只占一小块。','https://www.ctdsb.net/c1742_202301/1618667.html'],
['戴敦邦','水浒传 / 梁山人物','人物画','角色 笔墨','衣褶随肩背起伏，人物各有站相。','https://news.sjtu.edu.cn/mtjj/20220306/167910.html','https://www.thepaper.cn/newsDetail_forward_16955947','创作报道'],
['刘承龙','黑神话：悟空 / 传统绘画','黑神话 · 绘画','角色 造像 笔墨','仿宋水墨绣像，细线勾出衣甲与须发。','https://caam.caa.edu.cn/info/1044/1264.htm'],
['於水','中国奇谭 / 小妖怪的夏天','动画导演','角色 志怪','小猪妖的深色剪影衬着浅绿山林。','https://www.why.com.cn/wx/article/2023/01/03/16727312591142311517.html'],
['王怡新','黑神话：悟空 / 壁画','黑神话 · 绘画','造像 笔墨 场景','《盘中之谜》的纸本与绢本并列。','https://caam.caa.edu.cn/info/1044/1264.htm'],
['满月猫','黑手道人 / 金甲犀','黑神话 · 模型','角色 器物','黑手道人的多臂结构与金甲犀的皮甲。','https://fullmooncat.artstation.com/projects/nJE9B6','https://fullmooncat.artstation.com/projects/3EqGLm','看金甲犀'],
['Joseph Liu','四姐 / 巫山猪妖与百眼魔君','黑神话 · 模型','角色 志怪','四姐的面部、衣饰与模型转面。','https://airoamer.artstation.com/albums/13882330','https://www.artstation.com/airoamer','作品集'],
['YuTian Li','MOJIN / Ancient Temple','环境制作','场景 器物','石门和柱列分隔地宫的明暗。','https://yutianli.artstation.com/projects/Ze2NXZ'],
['Yao Bangyang','山海经 / 女娲','神话设定','角色 造像','云气环绕女娲，身形隐入山色。','https://yaobangyang.artstation.com/projects/L26B9w'],
['Chen Xing','狴犴 / Bi An','神兽设定','角色 器物','拳套与肩甲加重了上身的分量。','https://www.artstation.com/artwork/eR5L2P'],
['林魂','雾山五行 / 创作访谈','动画导演','角色 笔墨','墨线随动作疏密变化。','https://www.thepaper.cn/newsDetail_forward_9099912'],
['寺田克也','大猿王与 THIS AND THAT','漫画','角色 笔墨','粗线勾出猿脸，细线密布衣甲。','https://ultra.shueisha.co.jp/manga/manga-900/'],
['月冈芳年','和汉百物语','浮世绘','志怪 笔墨','木版套色，人物与异象同处一景。','https://www.ndl.go.jp/imagebank/theme/wakan100'],
['竹谷隆之','自在置物 / 雷神与风神','立体造型','造像 器物','雷鼓环身，风袋绕肩。','https://kaiyodo.co.jp/items/kt-project/kyd-ktex06/','https://kaiyodo.co.jp/items/kt-project/kyd-ktex04/','看风神']
];
const teams = [
['游戏科学','黑神话：悟空','原作参照','场景 角色 造像','林间的暖光与雪地的冷光。','https://www.playstation.com/zh-hans-cn/games/black-myth-wukong/'],
['灵泽科技 · Leenzee','明末：渊虚之羽','游戏','场景 志怪 角色','羽化异变延伸到人物轮廓之外。','2277560'],
['灵游坊 · S-GAME','影之刃零','游戏','角色 器物 场景','近身交锋多在狭窄空间展开。','4115450'],
['上海美术电影制片厂','中国奇谭 / 联合出品','动画','志怪 笔墨 角色','同一短片集中的两种动物造型。','https://www.chinawriter.com.cn/n1/2023/0103/c419388-32598678.html'],
['六道无鱼','雾山五行 / 动画制作','动画','笔墨 场景 角色','山林用大片墨色，人物多用线描。','https://www.thepaper.cn/newsDetail_forward_9099912','https://www.ucg.cn/productinfo/1215009.html','设定集'],
['上海烛龙','古剑奇谭三','游戏','场景 器物','屋面与街道沿山势铺开。','994280','https://gjqt3.wangyuan.com/2018/06/29/000008.shtml','团队访谈'],
['赤烛游戏','返校 / 九日','游戏','志怪 场景 造像','校园走廊与祭仪空间。','555220','1809540','看九日'],
['BadMudStudio','暖雪','游戏','志怪 角色','俯视视角下，亮色标出攻击范围。','1296830'],
['The Game Kitchen','Blasphemous / 渎神','跨文化对照','造像 场景 志怪','尖盔的轮廓与建筑尖顶相呼应。','774361']
];

const firstVolume = new Set([...atlas,...teams].map(item=>item[0]))
atlas.push(
["徐天华 · Xu Tianhua","封神 / 昆仑与人物","电影概念","角色 场景 造像","昆仑的山体从云层中升起。","https://tianhuaxu.artstation.com/projects"],
["Tooth Wu","鬼商与毒僧","角色概念","角色 志怪 器物","鬼商伸手，毒僧收臂。","https://tooth.artstation.com/projects"],
["Xin Shen","山海经水墨 / 无神之地","水墨设定","笔墨 志怪 角色","墨线密集处勾出关节和鳞甲。","https://xinshen.artstation.com/projects"],
["yandantan","石僧 / 山海经","神怪设定","角色 志怪 造像","石僧的衣带与异兽的角形成不同轮廓。","https://tanyandan.artstation.com/projects"],
["苗锟","聊斋异闻录","志怪插画","志怪 笔墨 角色","小幅设色，异兽与人像共用素底。","https://wsdamwh.artstation.com/projects"],
["Yaning Li","青陵台 / 群山神庙","场景概念","场景 造像","殿宇藏在山壁与林木之间。","https://dakersay.artstation.com/projects"],
["枕鹤","小雷音寺 / 黄风岭 / 灵虚寺","环境作品","场景 造像","雪谷、黄土山径与林中寺院。","https://cranepillow.artstation.com/projects"],
["Roaster","望山坞 / 古寺遗迹","三维场景","场景 器物","望山坞的地下建筑采用冷色侧光。","https://roaster.artstation.com/projects"],
["阮佳 · Ruan Jia","Demon / Capital / Snow","幻想绘画","角色 场景 笔墨","暗部连成一片，亮色集中在局部。","https://ruanjia.artstation.com/projects"],
["黄光剑 · Huang Guangjian","哪吒 / 樵夫 / 红狼","幻想插画","角色 志怪","火光沿哪吒的动作方向延伸。","https://gyhgjart.artstation.com/projects"],
["Shiwei Li","悟空 / 白骨 / 西游","西游插画","角色 志怪","悟空与白骨分别以暖褐和青绿为主色。","https://kalada.artstation.com/projects"],
["shuxian zhang","关羽 / 张飞 / 财神","人物设定","角色 造像 器物","长髯、兵器与手势区分人物。","https://zsx.artstation.com/projects"],
["GUWEIZ","桥、渠与林","叙事插画","场景 角色 志怪","斗笠下的脸隐在暗处。","https://guweiz.artstation.com/projects"],
["Piotr Jabłoński","法师与魔鬼 / 不朽王座","跨文化对照","志怪 造像 角色","人物和王座合成厚重的暗色轮廓。","https://nicponim.artstation.com/projects"],
["Jakub Różalski","荒野异客","跨文化对照","志怪 场景","雪地里的人影标出了异兽的尺度。","https://jakubrozalski.artstation.com/projects"],
["Bastien Lecouffe Deharme","黑巫师与埃尔里克","跨文化对照","角色 志怪 笔墨","手与面孔从暗色衣袍间显露。","https://deharme.artstation.com/projects"]
)
teams.push(
["云山小雨工作室 · MistyMountainStudio","山海旅人","像素志怪","志怪 场景 笔墨","像素剪影分出树冠、屋檐与远山。","1161170"],
["北京荔枝文化 · Litchi Culture","纸人","民俗恐怖","志怪 场景 器物","窗光落在旧宅的家具上。","1051310"],
["拾英工作室","三伏 / 烟火","民俗悬疑","志怪 场景","青绿走廊与暗红门扇。","1880330","1288310","烟火"],
["Everstone Studio","燕云十六声","武侠场景","场景 角色","水面映出远山，灯火勾出街巷。","3564740"],
["OMEGAMES STUDIO","山河旅探","历史悬疑","场景 角色 器物","服饰、随身物件与案卷图示。","1746030"],
["灵煦工作室","镇邪","民俗恐怖","器物 志怪 场景","俯视庭院，灯火只照亮局部。","1939560"],
["零创游戏","饿殍：明末千里行","历史叙事","角色 场景","低饱和的土色贯穿村落与衣饰。","2593370"],
["The Swordman Studio","逸剑风云决","像素武侠","场景 笔墨","树影与水面分出近景和远景。","1876890"],
["FromSoftware","只狼 / 艾尔登法环","跨文化对照","场景 造像 角色","屋顶上的近战与远望王城的视角。","814380","1245620","艾尔登法环"],
["光荣特库摩 · KOEI TECMO","仁王 2 / 卧龙","妖怪动作","角色 器物 志怪","兽角、盔缨与刀锋交错。","1325200","1448440","卧龙"],
["Ghostpie Studio","港诡实录","民俗恐怖","场景 志怪 造像","红光集中在神龛和招牌上。","1178490"],
["Edelweiss","天穗之咲稻姬","神话与农事","角色 器物 场景","田间劳作与战斗中的人物姿态。","1356670"],
["NEOWIZ","匹诺曹的谎言","跨文化对照","器物 场景 角色","钟面与人偶共用齿轮和金属骨架。","1627720"],
["Cloak and Dagger Games","霍布古冢之谜","跨文化对照","志怪 场景","石堆和村屋沿低平的地平线展开。","1182310"],
["Bloober Team","寂静岭 2","跨文化对照","场景 志怪","街道边缘逐渐隐入浓雾。","2124490"],
["Live Wire 与 Adglobe","终焉之莉莉","跨文化对照","造像 场景 志怪","白色人物剪影穿过深色废墟。","1369630"],
["Asobo Studio","瘟疫传说：无罪","跨文化对照","场景 角色","低视角下，路边草木遮住部分远景。","752590"]
)

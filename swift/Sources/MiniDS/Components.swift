import SwiftUI
private struct MiniIconTintKey: EnvironmentKey { static let defaultValue: Color? = nil }
extension EnvironmentValues {
 var miniIconTint: Color? { get { self[MiniIconTintKey.self] } set { self[MiniIconTintKey.self] = newValue } }
}

public struct MiniButton: View {
 public enum Variant: String { case primary, secondary, tertiary }
 public enum State: String { case `default`, disabled }
 public enum Size: String { case large, small }
 let label: String; let variant: Variant; let state: State; let size: Size; let action: () -> Void
 public init(label: String, variant: Variant = .primary, state: State = .default, size: Size = .large, action: @escaping () -> Void = {}) { self.label=label; self.variant=variant; self.state=state; self.size=size; self.action=action }
 private var foreground: Color { state == .disabled ? MiniTokens.colorDisabledText : variant == .primary ? MiniTokens.colorTextOnPrimary : variant == .secondary ? MiniTokens.colorPrimary : MiniTokens.colorTextLink }
 private var background: Color { variant == .primary ? (state == .disabled ? MiniTokens.colorDisabledBg : MiniTokens.colorPrimary) : variant == .secondary ? MiniTokens.colorBgBase : .clear }
 public var body: some View { SwiftUI.Button(action:action) { Text(label).font(.custom("NotoSansJP-Bold", size:size == .large ? 15 : 14)).padding(.horizontal,size == .large ? 16 : 12).frame(maxWidth:size == .large ? .infinity : nil,minHeight:size == .large ? 48 : 32).foregroundStyle(foreground).background(background,in:RoundedRectangle(cornerRadius:size == .large ? 8 : 4)).overlay(RoundedRectangle(cornerRadius:size == .large ? 8 : 4).stroke(variant == .secondary ? (state == .disabled ? MiniTokens.colorBorder : MiniTokens.colorPrimary) : .clear,lineWidth:1)) }.buttonStyle(.plain).disabled(state == .disabled) }
}
public struct MiniStatusBar: View {
 let time: String
 public init(time:String = "9:41") {self.time=time}
 public var body: some View { HStack { Text(time).font(.custom("NotoSansJP-Bold",size:15));Spacer() }.padding(.horizontal,32).frame(height:47).foregroundStyle(MiniTokens.colorTextPrimary) }
}
public struct MiniHeader: View {
 public enum Leading: String { case close, back }
 let title:String; let leading:Leading; let leadingIcon:AnyView?; let onLeading:()->Void
 public init(title:String, leading:Leading = .close, leadingIcon:AnyView? = nil, onLeading:@escaping ()->Void = {}) {self.title=title;self.leading=leading;self.leadingIcon=leadingIcon;self.onLeading=onLeading}
 public var body: some View { HStack { SwiftUI.Button(action:onLeading) { leadingIcon ?? AnyView(MiniIcon(name:leading == .close ? .close : .back)) }.buttonStyle(.plain).accessibilityLabel(leading == .close ? "閉じる" : "戻る");Spacer();Text(title).font(.custom("NotoSansJP-Bold",size:17));Spacer();Color.clear.frame(width:20,height:20) }.padding(.horizontal,16).frame(minHeight:48).foregroundStyle(MiniTokens.colorTextPrimary).background(MiniTokens.colorBgBase) }
}
public struct MiniTabItem: Identifiable {
 public let id:String; public let label:String; public let icon:AnyView
 public init(id:String,label:String,icon:AnyView){self.id=id;self.label=label;self.icon=icon}
}
public struct MiniTabBar: View {
 public static var defaultItems:[MiniTabItem] { zip([MiniIcon.Name.home,.heart,.camera,.work,.wallet],["ホーム","いいね！","出品","はたらく","おさいふ"]).map { MiniTabItem(id:$0.0.rawValue,label:$0.1,icon:AnyView(MiniIcon(name:$0.0))) } }
 let items:[MiniTabItem];let selectedID:String;let onSelect:(String)->Void
 public init(items:[MiniTabItem] = MiniTabBar.defaultItems,selectedID:String = "home",onSelect:@escaping (String)->Void = {_ in}){self.items=items;self.selectedID=selectedID;self.onSelect=onSelect}
 public var body: some View { HStack(alignment:.top) { ForEach(items) { item in SwiftUI.Button {onSelect(item.id)} label:{VStack(spacing:2){item.icon;Text(item.label).font(.custom("NotoSansJP-Regular",size:10))}.frame(maxWidth:.infinity)}.buttonStyle(.plain).accessibilityAddTraits(selectedID == item.id ? .isSelected : []) } }.padding(.horizontal,16).padding(.top,8).frame(height:83,alignment:.top).foregroundStyle(MiniTokens.colorTextPrimary).background(MiniTokens.colorBgBase).overlay(alignment:.top){Rectangle().fill(MiniTokens.colorBorder).frame(height:1)} }
}
public struct MiniListRow: View {
 let label:String;let value:String;let showChevron:Bool;let chevron:AnyView?;let onTap:(()->Void)?
 public init(label:String,value:String,showChevron:Bool = true,chevron:AnyView? = nil,onTap:(()->Void)? = nil){self.label=label;self.value=value;self.showChevron=showChevron;self.chevron=chevron;self.onTap=onTap}
 private var content:some View { HStack {Text(label).font(.custom("NotoSansJP-Bold",size:14));Spacer();HStack(spacing:8){Text(value).font(.custom("NotoSansJP-Regular",size:14)).foregroundStyle(MiniTokens.colorTextSecondary);if showChevron {chevron ?? AnyView(MiniIcon(name:.chevron))}}}.padding(.horizontal,16).padding(.vertical,12).frame(minHeight:52).foregroundStyle(MiniTokens.colorTextPrimary).background(MiniTokens.colorBgBase) }
 public var body:some View {if let onTap {SwiftUI.Button(action:onTap){content}.buttonStyle(.plain)}else{content}}
}
public struct MiniSummaryRow: View {
 public enum Emphasis:String {case `default`,total}
 let label:String;let value:String;let emphasis:Emphasis
 public init(label:String,value:String,emphasis:Emphasis = .default){self.label=label;self.value=value;self.emphasis=emphasis}
 public var body:some View {HStack {Text(label).font(.custom(emphasis == .total ? "NotoSansJP-Bold":"NotoSansJP-Regular",size:14));Spacer();Text(value).font(.custom(emphasis == .total ? "NotoSansJP-Bold":"NotoSansJP-Regular",size:emphasis == .total ? 20:14))}.foregroundStyle(MiniTokens.colorTextPrimary)}
}
public struct MiniCouponEntry:View {
 let label:String;let value:String;let icon:AnyView?;let arrow:AnyView?;let onTap:()->Void
 public init(label:String,value:String,icon:AnyView? = nil,arrow:AnyView? = nil,onTap:@escaping ()->Void = {}){self.label=label;self.value=value;self.icon=icon;self.arrow=arrow;self.onTap=onTap}
 public var body:some View {SwiftUI.Button(action:onTap){HStack{HStack(spacing:8){icon ?? AnyView(MiniIcon(name:.coupon));Text(label)};Spacer();HStack(spacing:8){Text(value).foregroundStyle(MiniTokens.colorPrimary);arrow ?? AnyView(MiniIcon(name:.arrow))}}.font(.custom("NotoSansJP-Bold",size:14)).padding(.horizontal,16).padding(.vertical,12).frame(minHeight:48).foregroundStyle(MiniTokens.colorTextPrimary).background(MiniTokens.colorBgSubtle,in:RoundedRectangle(cornerRadius:8))}.buttonStyle(.plain)}
}
public struct MiniCouponCard:View {
 public enum State:String {case available,unavailable}
 let amount:String;let title:String;let condition:String;let expiry:String;let state:State;let icon:AnyView?;let useButton:AnyView?;let onUse:()->Void
 public init(amount:String,title:String,condition:String,expiry:String,state:State = .available,icon:AnyView? = nil,useButton:AnyView? = nil,onUse:@escaping ()->Void = {}){self.amount=amount;self.title=title;self.condition=condition;self.expiry=expiry;self.state=state;self.icon=icon;self.useButton=useButton;self.onUse=onUse}
 public var body:some View {VStack(alignment:.leading,spacing:4){HStack(spacing:6){icon ?? AnyView(MiniIcon(name:.coupon,color:state == .available ? MiniTokens.colorPrimary:MiniTokens.colorTextTertiary));Text(amount).font(.custom("NotoSansJP-Bold",size:20))}.foregroundStyle(state == .available ? MiniTokens.colorPrimary:MiniTokens.colorTextTertiary);Text(title).font(.custom("NotoSansJP-Bold",size:14));HStack(spacing:8){VStack(alignment:.leading,spacing:2){Text(condition);Text(expiry)}.font(.custom("NotoSansJP-Regular",size:12)).foregroundStyle(state == .available ? MiniTokens.colorTextSecondary:MiniTokens.colorTextTertiary);Spacer();(useButton ?? AnyView(MiniButton(label:state == .available ? "使う":"使えません",variant:.secondary,state:state == .available ? .default:.disabled,size:.small,action:onUse))).disabled(state == .unavailable)}}.environment(\.miniIconTint, state == .unavailable ? MiniTokens.colorTextTertiary : nil).frame(maxWidth:.infinity,alignment:.leading).padding(12).foregroundStyle(state == .available ? MiniTokens.colorTextPrimary:MiniTokens.colorTextTertiary).background(MiniTokens.colorBgBase,in:RoundedRectangle(cornerRadius:8)).overlay(RoundedRectangle(cornerRadius:8).stroke(MiniTokens.colorBorderDashed,style:StrokeStyle(lineWidth:1,dash:[4,4])))}
}
public struct MiniBanner:View {
 public enum Kind:String {case warning,info}
 let title:String;let bodyText:String;let type:Kind
 public init(title:String,body:String,type:Kind = .info){self.title=title;self.bodyText=body;self.type=type}
 public var body:some View {VStack(alignment:.leading,spacing:4){Text(title).font(.custom("NotoSansJP-Bold",size:14));Text(bodyText).font(.custom("NotoSansJP-Regular",size:12)).foregroundStyle(type == .warning ? MiniTokens.colorTextWarning:MiniTokens.colorTextSecondary)}.frame(maxWidth:.infinity,alignment:.leading).padding(12).foregroundStyle(type == .warning ? MiniTokens.colorTextWarning:MiniTokens.colorTextPrimary).background(type == .warning ? MiniTokens.colorBgWarning:MiniTokens.colorBgSubtle,in:RoundedRectangle(cornerRadius:8))}
}
public struct MiniThumbnail:View {
 let image:Image?;let size:CGFloat;let label:String
 public init(image:Image? = nil,size:CGFloat = 56,label:String = ""){self.image=image;self.size=size;self.label=label}
 public var body:some View {ZStack{MiniTokens.colorPlaceholder;if let image {image.resizable().scaledToFill()}}.frame(width:size,height:size).clipShape(RoundedRectangle(cornerRadius:4)).accessibilityLabel(label).accessibilityHidden(label.isEmpty)}
}
public struct MiniAvatar:View {
 let image:Image?;let size:CGFloat;let label:String
 public init(image:Image? = nil,size:CGFloat = 40,label:String = ""){self.image=image;self.size=size;self.label=label}
 public var body:some View {MiniThumbnail(image:image,size:size,label:label).clipShape(Circle())}
}

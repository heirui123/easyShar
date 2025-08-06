Component({
  data: {
    selected: 0,
    color: "#515151",
    selectedColor: "#000000",
    list: []
  },
  lifetimes: {
    attached: function() {
      this.updateTabBar();
    },
    ready: function() {
      this.updateTabBar();
    }
  },
  pageLifetimes: {
    show: function() {
      this.updateTabBar();
    }
  },
  methods: {
    updateTabBar: function() {
      const app = getApp();
      const isShowSocial = app.globalData.isShowSocial || false;
      
      // 基础选项卡配置
      let tabList = [
        {
          pagePath: "/pages/home/home",
          text: "首页",
          iconPath: "/tabBarIcon/home.png",
          selectedIconPath: "/tabBarIcon/home_ed.png"
        },
        {
          pagePath: "/pages/resource/resource",
          text: "互助",
          iconPath: "/tabBarIcon/resource.png",
          selectedIconPath: "/tabBarIcon/resource_ed.png"
        }
      ];
      
      // 如果社交功能开启，添加社交选项卡
      if (isShowSocial) {
        tabList.push({
          pagePath: "/pages/social/social",
          text: "社交",
          iconPath: "/tabBarIcon/social.png",
          selectedIconPath: "/tabBarIcon/social_ed.png"
        });
      }
      
      // 添加我的选项卡
      tabList.push({
        pagePath: "/pages/my/my",
        text: "我的",
        iconPath: "/tabBarIcon/my.png",
        selectedIconPath: "/tabBarIcon/my_ed.png"
      });
      
      this.setData({
        list: tabList
      });
      
      // 获取当前页面路径，设置选中状态
      const pages = getCurrentPages();
      const currentPage = pages[pages.length - 1];
      const url = `/${currentPage.route}`;
      const selected = this.data.list.findIndex(item => item.pagePath === url);
      
      this.setData({
        selected: selected >= 0 ? selected : 0
      });
    },
    switchTab(e) {
      const data = e.currentTarget.dataset;
      const url = data.path;
      wx.switchTab({url});
      this.setData({
        selected: data.index
      });
    }
  }
})
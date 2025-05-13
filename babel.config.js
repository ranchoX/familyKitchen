// babel-preset-taro 更多选项和默认值：
// https://github.com/NervJS/taro/blob/next/packages/babel-preset-taro/README.md
module.exports = {
  presets: [
    ['taro', {
      framework: 'react',
      ts: true,
      targets: {
        browsers: ['last 3 versions', 'Android >= 4.1', 'ios >= 8']
      }
    }]
  ],
  plugins: [
    '@babel/plugin-transform-runtime'
  ]
}
